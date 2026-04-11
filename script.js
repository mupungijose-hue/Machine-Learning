console.log("JS is running");
const MODEL_URL = "Model/";

let model;

// Load model AFTER page loads
window.onload = async function init() {
    model = await tmImage.load(MODEL_URL + "model.json", MODEL_URL + "metadata.json");
    console.log("Model loaded");
};

// Handle upload
document.getElementById("imageUpload").addEventListener("change", async function (event) {
    const file = event.target.files[0];
    if (!file) return;

    const img = document.createElement("img");
    img.src = window.URL.createObjectURL(file);
    img.width = 200;

    document.body.appendChild(img);

    img.onload = async () => {
        if (!model) {
            document.getElementById("result").innerHTML = "Model not loaded yet...";
            return;
        }

        const predictions = await model.predict(img);

        let resultText = "<h3>Results:</h3>";

        predictions.forEach(p => {
            resultText += `${p.className}: ${(p.probability * 100).toFixed(2)}% <br>`;
        });

        document.getElementById("result").innerHTML = resultText;
    };
});
