const MODEL_URL = "Model/";

let model, maxPredictions;

// Load the model
async function init() {
    model = await tmImage.load(MODEL_URL + "model.json", MODEL_URL + "metadata.json");
    maxPredictions = model.getTotalClasses();
    console.log("Model loaded successfully");
}

init();

// Handle image upload
document.getElementById("imageUpload").addEventListener("change", async function (event) {
    const file = event.target.files[0];

    if (!file) return;

    // Create image element
    const img = document.createElement("img");
    img.src = window.URL.createObjectURL(file);
    img.width = 200;

    // Show preview (optional but good)
    document.body.appendChild(img);

   img.onload = async () => {
    console.log("Image loaded");

    if (!model) {
        console.error("Model not loaded yet!");
        return;
    }

    const predictions = await model.predict(img);
    console.log(predictions);

        // Display results
        let resultText = "<h3>Prediction Results:</h3>";

        predictions.forEach(pred => {
            resultText += `${pred.className}: ${(pred.probability * 100).toFixed(2)}% <br>`;
        });

        document.getElementById("result").innerHTML = resultText;
    };
});
