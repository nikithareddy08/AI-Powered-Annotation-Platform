from fastapi import FastAPI
from pydantic import BaseModel
from ultralytics import YOLO
import os
from fastapi import UploadFile, File
import shutil

app = FastAPI()


class TrainRequest(BaseModel):
    dataset_path: str


@app.get("/")
def home():
    return {"status": "AI Service Running"}


@app.post("/train")
def train_model(request: TrainRequest):

    yaml_path = os.path.join(
        request.dataset_path,
        "data.yaml"
    )

    model = YOLO("yolov8n.pt")

    results = model.train(
        data=yaml_path,
        epochs=10,
        imgsz=640,
        project="../storage/trained-models",
        name="model-v1"
    )

    return {
        "status": "training_completed"
    }

@app.post("/predict")
async def predict_image(file: UploadFile = File(...)):

    temp_path = f"temp_{file.filename}"

    with open(temp_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    model = YOLO(
        "C:/Users/Nikitha Reddy/OneDrive/Desktop/ai-object-detection-platform/ai-service/runs/storage/trained-models/model-v1-2/weights/best.pt"
    )

    results = model(temp_path)

    predictions = []

    for result in results:

        for box in result.boxes:

            predictions.append({
                "class_id": int(box.cls[0]),
                "confidence": float(box.conf[0]),
                "x1": float(box.xyxy[0][0]),
                "y1": float(box.xyxy[0][1]),
                "x2": float(box.xyxy[0][2]),
                "y2": float(box.xyxy[0][3]),
            })

    return {
        "predictions": predictions
    }