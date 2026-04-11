const URL = "model/";

let model;

async function loadModel() {
  model = await tf.loadLayersModel(URL + "model.json");
}

loadModel();

document.getElementById("imageUpload").addEventListener("change", async function(event) {
  const file = event.target.files[0];
  const img = new Image();
  img.src = URL.createObjectURL(file);

  img.onload = async () => {
    const prediction = await model.predict(tf.browser.fromPixels(img).expandDims());
    document.getElementById("result").innerText = prediction;
  };
});