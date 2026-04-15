import "./reset.css";
import "./styles.css";

const locationForm = document.querySelector(".location-form");
const locationInput = document.querySelector(".location-search-box");

const API_KEY = "KX427EDYSVSZSU7WQ66APJ4KC";

async function getData(location) {
  try {
    const response = await fetch(
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?key=${API_KEY}`,
    );
    if (response.status !== 200) throw new Error(response.status);
    const responseJson = await response.json();
    console.log(responseJson)
    return responseJson;
  } catch (error) {
    console.log(error);
  }
}

locationForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const location = locationInput.value;
  getData(location);
});
