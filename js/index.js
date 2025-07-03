let search = document.querySelector("#search");
let find = document.querySelector("#find");

let temp;
let locationName;

function getDate(date) {
  const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const dayName = days[date.getDay()];
  const tomorrowName = days[(date.getDay() + 1) % 7];
  const afterTomorrowName = days[(date.getDay() + 2) % 7];
  const dayNumber = date.getDate();
  const monthName = months[date.getMonth()];
  document.querySelector("#weather1-day").innerHTML = dayName;
  document.querySelector("#weather2-day").innerHTML = tomorrowName;
  document.querySelector("#weather3-day").innerHTML = afterTomorrowName;
  document.querySelector(
    "#weather1-date"
  ).innerHTML = `${dayNumber} ${monthName}`;
}
getDate(new Date());

async function getWeather(loc) {
  let res = await fetch(
    `https://api.weatherapi.com/v1/forecast.json?key=3597408e364d49e6822200718252906&q=${loc}&days=3&aqi=no&alerts=no`
  );
  let data = await res.json();
  temp = data.current.temp_c;
  locationName = data.location.name;
  climate = data.current.condition.text;
  climateIcon = data.current.condition.icon;
  tempHigh2 = data.forecast.forecastday[1].day.maxtemp_c;
  tempLow2 = data.forecast.forecastday[1].day.mintemp_c;
  climate2 = data.forecast.forecastday[1].day.condition.text;
  climateIcon2 = data.forecast.forecastday[1].day.condition.icon;
  tempHigh3 = data.forecast.forecastday[2].day.maxtemp_c;
  tempLow3 = data.forecast.forecastday[2].day.mintemp_c;
  climate3 = data.forecast.forecastday[2].day.condition.text;
  climateIcon3 = data.forecast.forecastday[2].day.condition.icon;
  document.querySelector("#first-location").innerHTML = locationName;
  document.querySelector("#first-temp").innerHTML = temp;
  document.querySelector("#climate1").innerHTML = climate;
  document.querySelector("#climate1-img").src = `https:${climateIcon}`;
  document.querySelector("#temp2-high").innerHTML = tempHigh2;
  document.querySelector("#temp2-low").innerHTML = tempLow2;
  document.querySelector("#climate2").innerHTML = climate2;
  document.querySelector("#climate2-img").src = `https:${climateIcon2}`;
  document.querySelector("#temp3-high").innerHTML = tempHigh3;
  document.querySelector("#temp3-low").innerHTML = tempLow3;
  document.querySelector("#climate3").innerHTML = climate3;
  document.querySelector("#climate3-img").src = `https:${climateIcon3}`;
}

search.addEventListener("input", function () {
  if (search.value.length >= 3) {
    getWeather(search.value);
  }
});
