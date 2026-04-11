const URL = "Model/";

let model, maxPredictions;

async function init() {
    model = await tmImage.load(URL + "model.json", URL + "metadata.json");
    maxPredictions = model.getTotalClasses();
}

init();

document.getElementById("imageUpload").addEventListener("change", async function(event) {
    const file = event.target.files[0];
    const img = document.createElement("img");
    img.src = URL.createObjectURL(file);

    img.onload = async () => {
        const prediction = await model.predict(img);

        let resultText = "";
        prediction.forEach(p => {
            resultText += `${p.className}: ${(p.probability * 100).toFixed(2)}% <br>`;
        });

        document.getElementById("result").innerHTML = resultText;
    };
});
