import "./reset.css";
import "./styles.css";

const locationForm = document.querySelector(".location-form");
const locationInput = document.querySelector(".location-search-box");

const resultsElem = document.querySelector(".weather-result");

const API_KEY = "KX427EDYSVSZSU7WQ66APJ4KC";

async function getData(location) {
  const response = await fetch(
    `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?key=${API_KEY}`,
  );
  if (response.status !== 200) return new Error(response.status);
  const responseJson = await response.json();
  return responseJson;
}

async function searchWeather(location) {
  try {
    const weatherData = await getData(location);
    const curatedData = curateData(weatherData);
    displayData(curatedData);
  } catch (error) {
    console.log(error);
  }
}

function curateData(json) {
  console.log(json);
  const currentConditions = Object.assign(
    {},
    {
      address: json.resolvedAddress,
      currentCondition: json.currentConditions.conditions,
      currentTemp: json.currentConditions.temp,
      currentTempMin: json.days[0].tempmin,
      currentTempMax: json.days[0].tempmax,
    },
  );
  return currentConditions;
}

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
  searchWeather(location);
});
