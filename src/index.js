import "./reset.css";
import "./styles.css";
import { searchWeather } from "./dataRequest";

const locationForm = document.querySelector(".location-form");
const locationInput = document.querySelector(".location-search-box");
const resultsElem = document.querySelector(".weather-result");

function displayData(data) {
  resultsElem.replaceChildren();
  // const {address, currentCondition, currentTemp, currentTempMin, currentTempMax} = data;
  for (const key in data) {
    const dataElem = Object.assign(document.createElement("div"), {
      textContent: data[key],
    });
    resultsElem.appendChild(dataElem);
  }
}

locationForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const location = locationInput.value;
  locationInput.value = "";

  searchWeather(location).then((data) => displayData(data));
});
