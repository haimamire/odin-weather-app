import "./reset.css";
import "./styles.css";

const locationForm = document.querySelector(".location-form");
const locationInput = document.querySelector(".location-search-box");

locationForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const location = locationInput.value;
  console.log(location);
});
