
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
import pandas as pd
import joblib

app = FastAPI(title="Heart Disease Prediction API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Restrict this in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load trained ML artifacts
model = joblib.load("knn_heart_model.pkl")
scaler = joblib.load("heart_scaler.pkl")
expected_columns = joblib.load("heart_columns.pkl")


class PatientData(BaseModel):
    age: int = Field(ge=18, le=100)
    sex: str
    chest_pain: str
    resting_bp: int = Field(ge=80, le=200)
    cholesterol: int = Field(ge=100, le=600)
    fasting_bs: int = Field(ge=0, le=1)
    resting_ecg: str
    max_hr: int = Field(ge=60, le=220)
    exercise_angina: str
    oldpeak: float = Field(ge=0, le=6)
    st_slope: str


@app.get("/")
def home():
    return {"message": "Heart Disease Prediction API is running"}


@app.post("/predict")
def predict(data: PatientData):

    raw_input = {
        "Age": data.age,
        "RestingBP": data.resting_bp,
        "Cholesterol": data.cholesterol,
        "FastingBS": data.fasting_bs,
        "MaxHR": data.max_hr,
        "Oldpeak": data.oldpeak,
        "Sex_" + data.sex: 1,
        "ChestPainType_" + data.chest_pain: 1,
        "RestingECG_" + data.resting_ecg: 1,
        "ExerciseAngina_" + data.exercise_angina: 1,
        "ST_Slope_" + data.st_slope: 1
    }

    # Match training columns
    input_df = pd.DataFrame([raw_input])

    for col in expected_columns:
        if col not in input_df.columns:
            input_df[col] = 0

    input_df = input_df[expected_columns]

    # Apply the same scaler used during training
    scaled_input = scaler.transform(input_df)

    prediction = int(model.predict(scaled_input)[0])

    return {
        "prediction": prediction,
        "result": (
            "High Risk of Heart Disease"
            if prediction == 1
            else "Low Risk of Heart Disease"
        )
    }
