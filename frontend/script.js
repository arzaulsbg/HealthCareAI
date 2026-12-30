
const form = document.getElementById("predictionForm");
const predictBtn = document.getElementById("predictBtn");
const resultBox = document.getElementById("result");

form.addEventListener("submit", async (event) => {

    event.preventDefault();

    // Collect patient information
    const patientData = {
        age: Number(document.getElementById("age").value),
        sex: document.getElementById("sex").value,
        chest_pain: document.getElementById("chest_pain").value,
        resting_bp: Number(document.getElementById("resting_bp").value),
        cholesterol: Number(document.getElementById("cholesterol").value),
        fasting_bs: Number(document.getElementById("fasting_bs").value),
        resting_ecg: document.getElementById("resting_ecg").value,
        max_hr: Number(document.getElementById("max_hr").value),
        exercise_angina: document.getElementById("exercise_angina").value,
        oldpeak: Number(document.getElementById("oldpeak").value),
        st_slope: document.getElementById("st_slope").value
    };

    // Loading animation
    predictBtn.disabled = true;
    predictBtn.innerHTML = `
        <span class="loader"></span>
        Analyzing Health Data...
    `;

    resultBox.className = "result hidden";

    try {

        const response = await fetch(
            "https://healthcareai-1lee.onrender.com/predict",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(patientData)
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.detail
                    ? JSON.stringify(data.detail)
                    : "Prediction failed"
            );
        }

        // Display result
        resultBox.classList.remove("hidden");

        if (data.prediction === 1) {

            resultBox.className = "result danger";

            resultBox.innerHTML = `
                <h3>⚠️ Elevated Risk Indicator</h3>
                <p>
                    The ML model classified this input
                    as having a higher heart disease risk.
                    Please consult a qualified healthcare
                    professional for proper evaluation.
                </p>
            `;

        } else {

            resultBox.className = "result success";

            resultBox.innerHTML = `
                <h3>✓ Lower Risk Indicator</h3>
                <p>
                    The ML model classified this input
                    as having a lower heart disease risk.
                    This does not rule out heart disease.
                    Consult a healthcare professional if
                    you have symptoms or concerns.
                </p>
            `;

        }

        resultBox.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });

    } catch (error) {

        resultBox.className = "result danger";

        resultBox.innerHTML = `
            <h3>Something Went Wrong</h3>
            <p>${error.message}</p>
            <p>Check whether the FastAPI backend is running.</p>
        `;

    } finally {

        predictBtn.disabled = false;

        predictBtn.innerHTML = `
            <span>Analyze Heart Health</span>
            <span class="arrow">→</span>
        `;

    }

});
