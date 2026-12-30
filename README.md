# ❤️ HeartCare AI

An interactive heart-health assessment demo that combines a simple web interface with a machine-learning prediction API. Enter selected clinical measurements to receive a **lower-risk** or **higher-risk indicator** from the trained model.

> **Important:** This project is for educational and demonstration purposes only. It is not a medical device, does not provide a diagnosis, and must not be used to make healthcare decisions. Always consult a qualified healthcare professional.

## 🚀 Live Demo

**Live URL:** _Add the deployed application URL here after deployment._

<!-- Example: https://your-project.example.com -->

## ✨ Features

- Patient information form with range-constrained health measurements
- FastAPI endpoint that validates input and returns a model prediction
- Pre-trained KNN model and scaler loaded from the backend artifacts
- Responsive interface for showing lower- and higher-risk indicators
- Interactive API documentation available through FastAPI

## 🧰 Built With

| Area | Technologies |
| --- | --- |
| Frontend | HTML, CSS, JavaScript |
| Backend | Python, FastAPI, Pydantic |
| Machine learning | scikit-learn, pandas, joblib |

## 📁 Project Structure

```text
.
├── frontend/
│   ├── index.html             # Assessment form and page structure
│   ├── style.css              # Interface styling
│   └── script.js              # Form submission and result display
└── backend/
    ├── main.py                # FastAPI app and /predict endpoint
    ├── requirements.txt       # Python dependencies
    ├── knn_heart_model.pkl    # Trained KNN model
    ├── heart_scaler.pkl       # Feature scaler used by the model
    ├── heart_columns.pkl      # Expected model input columns
    └── HeartdiseaseFinal.ipynb # Model exploration/training notebook
```

## 🏁 Run Locally

### 1. Start the API

Open a terminal in the project root and run:

```bash
cd backend
python -m venv .venv
```

Activate the virtual environment:

```bash
# Windows PowerShell
.venv\Scripts\Activate.ps1

# macOS / Linux
source .venv/bin/activate
```

Install dependencies and launch the development server:

```bash
python -m pip install -r requirements.txt
uvicorn main:app --reload
```

The API will be available at `http://127.0.0.1:8000`. Interactive API docs are at `http://127.0.0.1:8000/docs`.

> Run Uvicorn from the `backend` directory so the model and scaler files are found using their current relative paths.

### 2. Serve the frontend

In a second terminal, from the project root:

```bash
cd frontend
python -m http.server 5500
```

Open `http://127.0.0.1:5500` in your browser. The form sends prediction requests to `http://127.0.0.1:8000/predict`.

## 🔌 API

### `POST /predict`

Provide a JSON object with the following fields:

| Field | Type | Accepted values / range |
| --- | --- | --- |
| `age` | integer | 18–100 |
| `sex` | string | `M` or `F` |
| `chest_pain` | string | `ATA`, `NAP`, `TA`, or `ASY` |
| `resting_bp` | integer | 80–200 |
| `cholesterol` | integer | 100–600 |
| `fasting_bs` | integer | `0` or `1` |
| `resting_ecg` | string | `Normal`, `ST`, or `LVH` |
| `max_hr` | integer | 60–220 |
| `exercise_angina` | string | `N` or `Y` |
| `oldpeak` | number | 0–6 |
| `st_slope` | string | `Up`, `Flat`, or `Down` |

Example response:

```json
{
  "prediction": 0,
  "result": "Low Risk of Heart Disease"
}
```

`prediction` is `0` for the lower-risk class and `1` for the higher-risk class. These are model outputs, not medical conclusions.

## 🌐 Deployment Notes

- Deploy the frontend and API as separate services or configure them to share an origin.
- Before deploying, update the API URL in `frontend/script.js` from `http://127.0.0.1:8000/predict` to the deployed API's `/predict` URL.
- Configure CORS in `backend/main.py` for the deployed frontend origin. The current permissive CORS configuration is intended for development, not production.
- Keep all three model artifacts (`knn_heart_model.pkl`, `heart_scaler.pkl`, and `heart_columns.pkl`) available alongside `main.py` when starting the API.

## 👤 Author

**Mohd Arzaul Haque**

---

Made with care as a machine-learning project. 💙
