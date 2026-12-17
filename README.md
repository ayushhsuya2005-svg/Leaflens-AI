<div align="center">

<!-- Logo / Banner -->
<img src="https://img.shields.io/badge/LeafLens_AI-Plant_Disease_Classifier-22c55e?style=for-the-badge&logo=leaf&logoColor=white" alt="LeafLens AI" height="50"/>

# 🌿 LeafLens AI — Plant Disease Classifier

**AI-powered potato leaf disease detection using a Deep CNN + FastAPI + React**

[![Python](https://img.shields.io/badge/Python-3.10%2B-3776AB?style=flat-square&logo=python&logoColor=white)](https://www.python.org/)
[![TensorFlow](https://img.shields.io/badge/TensorFlow-2.x-FF6F00?style=flat-square&logo=tensorflow&logoColor=white)](https://www.tensorflow.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.100%2B-009688?style=flat-square&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

</div>

---

## 📖 Overview

**LeafLens AI** is a full-stack deep learning web application that detects potato leaf diseases in real time. Upload a potato leaf image and the CNN model instantly classifies it into one of three categories:

| Class | Meaning |
|-------|---------|
| 🟢 **Healthy** | The plant shows no signs of disease |
| 🟡 **Early Blight** | Fungal infection caused by *Alternaria solani* |
| 🔴 **Late Blight** | Oomycete infection caused by *Phytophthora infestans* |

The backend is powered by a **TensorFlow/Keras CNN** trained on the [PlantVillage Dataset](https://www.kaggle.com/datasets/emmarex/plantdisease), and served via a high-performance **FastAPI** REST API. The frontend is built with **React + Vite** with a modern glassmorphism UI.

---

## ✨ Features

- 🧠 **Deep CNN Model** — Custom-built with `Resizing`, `Rescaling`, Conv2D, MaxPooling, and Dense layers
- ⚡ **Fast Inference** — Predictions returned in under 1 second
- 📤 **Drag & Drop Upload** — Intuitive image dropzone with preview
- 📊 **Confidence Visualization** — Real-time bar chart of all class probabilities
- 🌐 **REST API** — Clean FastAPI backend with automatic Swagger docs
- 🎨 **Premium UI** — Animated background, glassmorphism cards, and smooth micro-animations
- 🔄 **CORS Ready** — Configured for local development and easy production deployment

---

## 🏗️ Project Structure

```
plant-disease-classifier-cnn/
│
├── backend/                    # FastAPI Python backend
│   ├── main.py                 # API routes: GET /, GET /classes, POST /predict
│   ├── utils.py                # Image preprocessing helper
│   └── requirements.txt        # Python dependencies
│
├── frontend/                   # React + Vite frontend
│   ├── src/
│   │   ├── App.jsx             # Main app component
│   │   ├── main.jsx            # React entry point
│   │   ├── index.css           # Global styles (glassmorphism, animations)
│   │   └── components/
│   │       └── ImageDropzone.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

> **Note:** The model weights file (`.h5`) is excluded from version control via `.gitignore` due to file size. See [Model Setup](#-model-setup) below.

---

## 🚀 Getting Started

### Prerequisites

| Tool | Version |
|------|---------|
| Python | 3.10+ |
| Node.js | 18+ |
| npm | 9+ |
| Git | Any |

---

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/AnkitGit-prog/plant-disease-classifier-cnn.git
cd plant-disease-classifier-cnn
```

---

### 2️⃣ Backend Setup

```bash
cd backend

# Create and activate a virtual environment (recommended)
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # macOS/Linux

# Install dependencies
pip install -r requirements.txt
```

#### 🧠 Model Setup

Place your trained model file at the **project root**:

```
plant-disease-classifier-cnn/
└── model_original.h5   ← Put the model file here
```

> The model is a CNN trained on the PlantVillage Potato subset (3 classes, 256×256 input).  
> Contact the repository owner or train your own model using the PlantVillage dataset.

#### ▶️ Run the Backend

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

API will be available at: `http://localhost:8000`  
Interactive docs: `http://localhost:8000/docs`

---

### 3️⃣ Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

Frontend will be available at: `http://localhost:5173`

---

## 🔌 API Reference

### `GET /`
Health check — returns server status and model load status.

**Response:**
```json
{
  "status": "running",
  "message": "VisionAI CNN Backend is online. POST an image to /predict.",
  "model_loaded": true,
  "classes": ["Early Blight", "Late Blight", "Healthy"]
}
```

---

### `GET /classes`
Returns the list of detectable disease classes.

**Response:**
```json
{
  "classes": ["Early Blight", "Late Blight", "Healthy"],
  "count": 3
}
```

---

### `POST /predict`
Classifies an uploaded leaf image.

**Request:** `multipart/form-data` with field `file` (JPEG/PNG image)

**Response:**
```json
{
  "class_name": "Early Blight",
  "class_index": 0,
  "confidence_percentage": 94.73,
  "raw_probabilities": [0.947312, 0.032451, 0.020237]
}
```

**Error Codes:**
| Code | Reason |
|------|--------|
| `400` | Uploaded file is not an image |
| `503` | Model not loaded on server |
| `500` | Internal prediction error |

---

## 🧠 Model Architecture

The CNN model is built with TensorFlow/Keras and features:

```
Input (256×256 RGB)
  → Resizing(256, 256)
  → Rescaling(1/255)
  → Conv2D(32, 3×3, ReLU) → MaxPooling2D
  → Conv2D(64, 3×3, ReLU) → MaxPooling2D
  → Conv2D(64, 3×3, ReLU) → MaxPooling2D
  → Flatten
  → Dense(64, ReLU)
  → Dense(3, Softmax)   ← 3 output classes
```

- **Dataset:** PlantVillage — Potato subset
- **Input Size:** 256 × 256 pixels
- **Output:** Softmax probabilities over 3 classes
- **Inference Time:** < 1 second on CPU

---

## 🖥️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18, Vite 5, Axios, Lucide React |
| **Backend** | Python 3.10+, FastAPI, Uvicorn |
| **ML Framework** | TensorFlow 2.x / Keras |
| **Image Processing** | Pillow, NumPy |
| **Styling** | Vanilla CSS (Glassmorphism, Animations) |

---

## 📸 Screenshots

> Upload a potato leaf image → Get instant disease classification with confidence scores.

| Feature | Description |
|---------|-------------|
| Drag & Drop Upload | Drop any `.jpg` / `.png` potato leaf photo |
| Real-time Prediction | CNN inference result in under 1 second |
| Confidence Chart | Visual bar chart of all class probabilities |
| Disease Severity | Color-coded result (green / yellow / red) |

---

## 🛠️ Development

### Running Both Servers Concurrently

**Terminal 1 — Backend:**
```bash
cd backend
uvicorn main:app --reload --port 8000
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm run dev
```

Then open `http://localhost:5173` in your browser.

---

## 📁 Environment & Configuration

| Variable | Default | Description |
|----------|---------|-------------|
| Backend Port | `8000` | FastAPI Uvicorn port |
| Frontend Port | `5173` | Vite dev server port |
| API URL | `http://127.0.0.1:8000/predict` | Configured in `App.jsx` |
| Model Path | `../model_original.h5` | Relative to `backend/main.py` |

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

## 🙌 Acknowledgements

- [PlantVillage Dataset](https://www.kaggle.com/datasets/emmarex/plantdisease) — Leaf disease image dataset
- [TensorFlow / Keras](https://www.tensorflow.org/) — Deep learning framework
- [FastAPI](https://fastapi.tiangolo.com/) — Modern Python web framework
- [React](https://react.dev/) + [Vite](https://vitejs.dev/) — Frontend tooling

---

<div align="center">

**Built with 💚 by [Ankit](https://github.com/AnkitGit-prog)**

*LeafLens AI — See Beyond the Surface*

</div>
