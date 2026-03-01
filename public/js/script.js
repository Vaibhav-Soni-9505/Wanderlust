(() => {
  "use strict";

  // Fetch all the forms we want to apply custom Bootstrap validation styles to
  const forms = document.querySelectorAll(".needs-validation");

  // Loop over them and prevent submission
  Array.from(forms).forEach((form) => {
    form.addEventListener(
      "submit",
      (event) => {
        if (!form.checkValidity()) {
          event.preventDefault();
          event.stopPropagation();
        }

        form.classList.add("was-validated");
      },
      false,
    );
  });
})();

// setTimeout(() => {
//     const alertNode = document.querySelectorAll(".alert");
//     if (alertNode) {
//       alertNode.remove();
//     }
//   }, 3000);

setTimeout(() => {
    const flashmsg = document.querySelectorAll(".flash");

    flashmsg.forEach((alert) => {
      alert.remove();
    });
  }, 3000); 
