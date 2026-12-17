# ─────────────────────────────────────────────────────────────
#  LeafLens AI — Backend Dockerfile
#  FastAPI + TensorFlow CNN Inference Server
# ─────────────────────────────────────────────────────────────
FROM python:3.11-slim

# System deps for TensorFlow (libstdc++, etc.)
RUN apt-get update && apt-get install -y --no-install-recommends \
    libgomp1 \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Install Python dependencies first (layer caching)
COPY requirements.txt .
RUN pip install --no-cache-dir --upgrade pip \
 && pip install --no-cache-dir -r requirements.txt

# Copy backend source code
COPY . .

# The model is mounted at /model_original.h5 via docker-compose volume.
# main.py resolves MODEL_PATH as: dirname(dirname(__file__)) / model_original.h5
# Inside the container: /app/main.py → dirname = /app → dirname = / → /model_original.h5 ✓

EXPOSE 8000

# Disable oneDNN verbose logs for cleaner output
ENV TF_ENABLE_ONEDNN_OPTS=0
ENV TF_CPP_MIN_LOG_LEVEL=2

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
