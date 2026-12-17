import numpy as np
from PIL import Image
import io

def preprocess_image(image_bytes: bytes, target_size=None):
    """
    Preprocesses an uploaded image for the CNN model.

    The model architecture already contains:
      - tf.keras.layers.Resizing(256, 256)   — resizes any input to 256x256
      - tf.keras.layers.Rescaling(1./255)    — normalizes pixels to [0, 1]

    So this function ONLY needs to:
      1. Open the image from bytes
      2. Convert to RGB (drop alpha channel if present)
      3. Convert to a uint8 numpy array  (H, W, 3)  in range [0, 255]
      4. Add a batch dimension → (1, H, W, 3)

    No manual resizing or normalization is done here.
    """
    image = Image.open(io.BytesIO(image_bytes))
    if image.mode != 'RGB':
        image = image.convert('RGB')

    img_array = np.array(image, dtype=np.uint8)

    # Add batch dimension -> (1, H, W, 3)
    img_array = np.expand_dims(img_array, axis=0)

    return img_array
