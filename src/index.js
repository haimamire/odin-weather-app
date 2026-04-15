import "./reset.css";
import "./styles.css";
import { searchWeather } from "./dataRequest";

const rootElem = document.documentElement;
const locationForm = document.querySelector(".location-form");
const locationInput = document.querySelector(".location-search-box");
const unitInput = document.querySelector(".unit-selector");
const resultsElem = document.querySelector(".weather-result");

function displayData(data) {
  resultsElem.replaceChildren();
  // const {address, currentCondition, currentTemp, currentTempMin, currentTempMax} = data;
  for (const key in data) {
    if (key === "conditionKeyword") {
      changePageStyle(data[key]);
      continue;
    }
    const dataElem = Object.assign(document.createElement("div"), {
      textContent: data[key],
      classList: key,
    });
    resultsElem.appendChild(dataElem);
  }
}

function changePageStyle(condition) {
  switch (condition) {
    case "partly-cloudy-day":
      rootElem.style.setProperty("--bg", "#80ABBF")
      break;
    case "rain":
      rootElem.style.setProperty("--bg", "#667294")
      break;
    case "clear-day":
      rootElem.style.setProperty("--bg", "#8EDBED")
      break;
    case "clear-night":
      rootElem.style.setProperty("--bg", "#002B3D")
      break;
    case "partly-cloudy-night":
      rootElem.style.setProperty("--bg", "#223138")
      break;
    case "cloudy":
      rootElem.style.setProperty("--bg", "#667294")
      break;
    default:
      break;
  }
}

locationForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const location = locationInput.value;
  const unit = unitInput.value;
  locationInput.value = "";

  searchWeather(location, unit).then((data) => displayData(data));
});
