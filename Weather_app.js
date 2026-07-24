// Get HTML Elements

const button = document.querySelector("button");
const input = document.querySelector('input');

const temp = document.querySelector("#temp");
const humidityText = document.querySelector("#humidity")

// Detect Button Click

button.addEventListener(('click'),async()=>{
console.log('button clicked');
  const city = input.value.trim();//.trim() to handlee extra space
  if(city==""){
    console.log("Please enter a city");
    return;
  }

//API Request URL
const API_KEY = "7a6771e06ee244c4b55111819261807";
const response = await fetch(`https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city},India&aqi=no`);
const data = await response.json();

const temperature = data.current.temp_c;
const humidity = data.current.humidity;

temp.textContent = `Temperature: ${temperature}°C`;
humidityText.textContent = `Humidity: ${humidity}%`;
})