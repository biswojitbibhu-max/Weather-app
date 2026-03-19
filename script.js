const btn = document.getElementById("btn");
const input = document.getElementById("input");

const temp = document.querySelector(".Temp h1");
const cityName = document.querySelector(".Temp h2");
const humidity = document.querySelector(".humidity h1");
const wind = document.querySelector(".wind h1");

const apiKey = "d02e87f8773341a2b4d61757261903";

btn.addEventListener("click", () => {
  const city = input.value;

  if (city === "") {
    alert("Please enter city name");
    return;
  }

  getWeather(city);
});

async function getWeather(city) {
  const url = `https://api.weatherapi.com/v1/current.json?key=d02e87f8773341a2b4d61757261903&q=${city}&aqi=yes`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    console.log(data);

    temp.innerText = data.current.temp_c + " °C";
    cityName.innerText = data.location.name;
    humidity.innerText = data.current.humidity + "%";
    wind.innerText = data.current.wind_kph + " km/h";
  } catch (error) {
    alert("Error fetching data");
  }
}
