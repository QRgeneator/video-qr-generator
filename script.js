const cloudName = "dkfj94uga";
const uploadPreset = "hellopuspa";

async function uploadVideo() {
  const file = document.getElementById("videoInput").files[0];
  if (!file) {
    alert("Upload video first!");
    return;
  }

  document.getElementById("loader").innerText = "Uploading...";

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", uploadPreset);

  const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/video/upload`, {
    method: "POST",
    body: formData
  });

  const data = await res.json();

  document.getElementById("loader").innerText = "";

  generateQR(data.secure_url);
}

function generateQR(url) {
  const qrBox = document.getElementById("qrBox");
  qrBox.innerHTML = "";

  new QRCode(qrBox, {
    text: url,
    width: 200,
    height: 200
  });

  document.getElementById("downloadBtn").style.display = "block";

  document.getElementById("downloadBtn").onclick = function () {
    const canvas = qrBox.querySelector("canvas");
    const link = document.createElement("a");
    link.href = canvas.toDataURL();
    link.download = "qr-code.png";
    link.click();
  };
}
