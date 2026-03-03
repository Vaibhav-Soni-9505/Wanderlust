const imageInput = document.getElementById("imageUpload");
const previewContainer = document.getElementById("previewContainer");
const errorDiv = document.getElementById("imageError");

imageInput.addEventListener("change", async () => {
  const files = imageInput.files;

  previewContainer.innerHTML = "";
  errorDiv.innerText = "";

  if (files.length > 5) {
    errorDiv.innerText = "You can upload maximum 5 images only.";
    imageInput.value = "";
    return;
  }

  const compressedFiles = [];

  for (let file of files) {
    const options = {
      maxSizeMB: 0.4,
      maxWidthOrHeight: 1600,
      useWebWorker: true,
    };

    try {
      const compressed = await imageCompression(file, options);

      const newFile = new File([compressed], file.name, {
        type: compressed.type,
      });

      compressedFiles.push(newFile);

      const reader = new FileReader();

      reader.onload = (e) => {
        const img = document.createElement("img");
        img.src = e.target.result;
        img.style.width = "120px";
        img.style.height = "90px";
        img.style.objectFit = "cover";
        img.classList.add("rounded");

        previewContainer.appendChild(img);
      };

      reader.readAsDataURL(newFile);
    } catch (err) {
      console.log(err);
    }
  }

  const dataTransfer = new DataTransfer();

  compressedFiles.forEach((file) => {
    dataTransfer.items.add(file);
  });

  imageInput.files = dataTransfer.files;
});

const form = document.getElementById("newListingForm");
const loader = document.getElementById("loader");
const submitBtn = document.getElementById("submitBtn");

form.addEventListener("submit", () => {
  loader.style.display = "block";
  submitBtn.disabled = true;
  submitBtn.innerText = "Uploading...";
});
