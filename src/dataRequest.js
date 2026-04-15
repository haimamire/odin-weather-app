const API_KEY = "KX427EDYSVSZSU7WQ66APJ4KC";

export async function searchWeather(location) {
  try {
    const weatherData = await getData(location);
    return curateData(weatherData);
  } catch (error) {
    console.log(error);
  }
}

async function getData(location) {
  const response = await fetch(
    `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?key=${API_KEY}`,
  );
  if (response.status !== 200) return new Error(response.status);
  const responseJson = await response.json();
  return responseJson;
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
