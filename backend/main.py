import cv2
import numpy as np
import tensorflow as tf
import mediapipe as mp
from database import engine, Base
import models_db
from routers import users

from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware

from mediapipe.tasks import python
from mediapipe.tasks.python import vision

from collections import deque
from pathlib import Path

app = FastAPI()
Base.metadata.create_all(bind=engine)

app.include_router(users.router)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

BASE = Path(__file__).parent

MODEL_PATH = BASE / "models/best_isl_hand_pose.keras"
TASK_PATH = BASE / "models/holistic_landmarker.task"
CLASSES_PATH = BASE / "label_classes.npy"

model = tf.keras.models.load_model(MODEL_PATH)
classes = np.load(CLASSES_PATH)

options = vision.HolisticLandmarkerOptions(
    base_options=python.BaseOptions(
        model_asset_path=str(TASK_PATH)
    ),
    running_mode=vision.RunningMode.IMAGE
)

landmarker = vision.HolisticLandmarker.create_from_options(options)

sequence = deque(maxlen=50)


def extract_features(result):

    pose = np.zeros((33, 5), dtype=np.float32)
    left = np.zeros((21, 3), dtype=np.float32)
    right = np.zeros((21, 3), dtype=np.float32)

    def get_landmarks(collection):
        if not collection:
            return []

        first = collection[0]

        if hasattr(first, "x"):
            return collection

        return first

    # Pose landmarks
    pose_landmarks = get_landmarks(result.pose_landmarks)

    for i, lm in enumerate(pose_landmarks[:33]):
        pose[i] = [
            lm.x,
            lm.y,
            lm.z,
            getattr(lm, "visibility", 0.0) or 0.0,
            getattr(lm, "presence", 0.0) or 0.0
        ]

    # Left hand
    left_landmarks = get_landmarks(result.left_hand_landmarks)

    for i, lm in enumerate(left_landmarks[:21]):
        left[i] = [lm.x, lm.y, lm.z]

    # Right hand
    right_landmarks = get_landmarks(result.right_hand_landmarks)

    for i, lm in enumerate(right_landmarks[:21]):
        right[i] = [lm.x, lm.y, lm.z]

    features = np.concatenate([
        pose.flatten(),
        left.flatten(),
        right.flatten()
    ])

    assert features.shape == (291,)

    return features


@app.get("/")
def home():
    return {"message": "EchoBridge ISL API running"}


@app.post("/predict")
async def predict(file: UploadFile = File(...)):

    contents = await file.read()

    image = cv2.imdecode(
        np.frombuffer(contents, np.uint8),
        cv2.IMREAD_COLOR
    )

    if image is None:
        return {"error": "Invalid image"}

    image = cv2.resize(image, (640, 720))
    rgb = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)

    mp_image = mp.Image(
        image_format=mp.ImageFormat.SRGB,
        data=rgb
    )

    result = landmarker.detect(mp_image)

    sequence.append(extract_features(result))

    if len(sequence) < 50:
        return {
            "status": "collecting",
            "frames": len(sequence),
            "required": 50
        }

    predictions = model.predict(
        np.expand_dims(np.array(sequence), axis=0),
        verbose=0
    )[0]

    top_indices = np.argsort(predictions)[-3:][::-1]

    return {
    "status": "success",
    "prediction": str(classes[top_indices[0]]),
    "confidence": float(predictions[top_indices[0]]),
    "alternatives": [
        {
            "word": str(classes[i]),
            "confidence": float(predictions[i])
        }
        for i in top_indices
    ]
}

    return {
        "status": "success",
        "prediction": str(classes[index]),
        "confidence": float(predictions[index])
    }