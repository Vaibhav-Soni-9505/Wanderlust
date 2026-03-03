document.addEventListener("DOMContentLoaded", function () {
  const MAX_IMAGES = 5;
  let existingImagesCount =
    Number(document.getElementById("existingCount").dataset.count) || 0;

  const imageInput = document.getElementById("imageUpload");
  const previewContainer = document.getElementById("previewContainer");
  const errorDiv = document.getElementById("imageError");
  const remainingText = document.getElementById("remainingCount");

  function updateRemaining() {
    const remaining = MAX_IMAGES - existingImagesCount;
    remainingText.innerText = remaining;
    if (remaining <= 0) imageInput.disabled = true;
  }

  updateRemaining();

  if (imageInput) {
    imageInput.addEventListener("change", async function () {
      previewContainer.innerHTML = "";
      errorDiv.innerText = "";

      const files = Array.from(this.files);

      if (files.length + existingImagesCount > MAX_IMAGES) {
        errorDiv.innerText = "You can upload maximum 5 images.";
        this.value = "";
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

          reader.onload = function (e) {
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
  }

  const deleteButtons = document.querySelectorAll(".delete-btn");

  deleteButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      const filename = this.dataset.filename;
      const wrapper = this.parentElement;
      const hiddenInput = wrapper.querySelector(".delete-input");

      hiddenInput.value = filename;
      wrapper.style.display = "none";

      existingImagesCount--;

      updateRemaining();
    });
  });
  const form = document.getElementById("editListingForm");
  const loader = document.getElementById("loader");
  const submitBtn = document.getElementById("submitBtn");

  if (form) {
    form.addEventListener("submit", function () {
      const hasNewImages = imageInput && imageInput.files.length > 0;

      const deletedImages = Array.from(
        document.querySelectorAll(".delete-input"),
      ).some((input) => input.value !== "");

      if (hasNewImages || deletedImages) {
        loader.style.display = "flex";
        submitBtn.disabled = true;
        submitBtn.innerText = "Uploading...";
      }
    });
  }
});
