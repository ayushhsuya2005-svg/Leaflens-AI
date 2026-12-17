from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import tensorflow as tf
import numpy as np
import os

from utils import preprocess_image

app = FastAPI(
    title="VisionAI Plant Leaf Classifier",
    description="FastAPI backend for serving predictions from a trained Keras CNN model.",
    version="1.0.0"
)

# CORS - allow all origins for development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load Model
MODEL_PATH = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "model_original.h5"
)

try:
    print("Loading model...", MODEL_PATH)
    model = tf.keras.models.load_model(MODEL_PATH)
    print("SUCCESS: Model loaded!", model.input_shape, model.output_shape)
except Exception as e:
    print("Model load failed:", e)
    model = None

# PlantVillage Potato classes — sorted alphabetically as used during training:
# Potato___Early_blight (idx 0), Potato___Late_blight (idx 1), Potato___healthy (idx 2)
CLASS_NAMES = ["Early Blight", "Late Blight", "Healthy"]

@app.get("/")
def read_root():
    return {
        "status": "running",
        "message": "VisionAI CNN Backend is online. POST an image to /predict.",
        "model_loaded": model is not None,
        "classes": CLASS_NAMES,
    }


@app.get("/classes")
def get_classes():
    return {"classes": CLASS_NAMES, "count": len(CLASS_NAMES)}


@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    if model is None:
        raise HTTPException(
            status_code=503,
            detail="Model not loaded. Check server startup logs for errors."
        )

    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(
            status_code=400,
            detail="Uploaded file is not an image."
        )

    try:
        contents = await file.read()
        # The model has Resizing(256,256) and Rescaling(1/255) built-in,
        # so we pass raw uint8 pixels — no manual resize/normalize needed.
        img_array = preprocess_image(contents)
        predictions = model.predict(img_array, verbose=0)

        predicted_idx = int(np.argmax(predictions[0]))
        confidence = float(predictions[0][predicted_idx]) * 100.0

        class_name = (
            CLASS_NAMES[predicted_idx]
            if predicted_idx < len(CLASS_NAMES)
            else "Class " + str(predicted_idx)
        )

        return JSONResponse(content={
            "class_name": class_name,
            "class_index": predicted_idx,
            "confidence_percentage": round(confidence, 2),
            "raw_probabilities": [round(float(p), 6) for p in predictions[0]],
        })

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail="Prediction failed: " + str(e))
