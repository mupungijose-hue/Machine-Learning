const MODEL_URL = "Model/";

let model;

// Load model
async function init() {
    try {
        console.log("Loading model...");
        model = await tmImage.load(MODEL_URL + "model.json", MODEL_URL + "metadata.json");
        console.log("Model loaded successfully!");
    } catch (error) {
        console.error("Error loading model:", error);
    }
}

init();

document.getElementById("imageUpload").addEventListener("change", async function (event) {
    const file = event.target.files[0];
    if (!file) return;

    const img = document.createElement("img");
    img.src = window.URL.createObjectURL(file);
    img.width = 200;

    document.body.appendChild(img);

    img.onload = async () => {
        console.log("Image loaded");

        if (!model) {
            console.error("Model is NOT loaded!");
            document.getElementById("result").innerHTML = "ERROR: Model not loaded";
            return;
        }

        try {
            const predictions = await model.predict(img);
            console.log("Predictions:", predictions);

            let resultText = "<h3>Results:</h3>";

            predictions.forEach(p => {
                resultText += `${p.className}: ${(p.probability * 100).toFixed(2)}% <br>`;
            });

            document.getElementById("result").innerHTML = resultText;

        } catch (err) {
            console.error("Prediction error:", err);
        }
    };
});
