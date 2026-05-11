const wrapper = document.querySelector(".wrapper");
const map = document.querySelector(".wrapper svg");
const containerForm = document.querySelector(".container-form-add-location");

let coords = { x: 0, y: 0 };

wrapper.addEventListener("dblclick", function (e) {
  const rect = map.getBoundingClientRect();

  const xPercent = ((e.clientX - rect.left) / rect.width) * 100;
  const yPercent = ((e.clientY - rect.top) / rect.height) * 100;

  coords.x = xPercent;
  coords.y = yPercent;

  containerForm.style.display = "block";
  containerForm.style.left = e.clientX + "px";
  containerForm.style.top = e.clientY + "px";
});
