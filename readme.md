# 🌤️ Weather App

A simple weather application built using **HTML, CSS, JavaScript (DOM Manipulation)** and integrated with a free weather **API**.  
It allows users to search for a city and get real-time weather updates including temperature, humidity, feels-like, and wind speed.  

---

## 🚀 Features
- 🌍 Search weather by city name  
- 🌡️ Displays temperature, humidity, feels-like, and wind speed  
- 📊 Dynamic rendering with **DOM manipulation** (no hardcoded HTML)  
- 🎨 Styled with **Bootstrap** + custom CSS  
- 🔄 Loading spinner while fetching data  
- ⚡ Error handling for invalid city inputs  

---

## 🛠️ Tech Stack
- **HTML5**  
- **CSS3**  
- **JavaScript (ES6)** – DOM Manipulation, Fetch API, Async/Await  
- **Bootstrap 5** – Styling & Loader  

---

## 📦 Installation & Usage
1. Clone the repository  
   ```bash
   git clone https://github.com/your-username/weather-app.git

2. Open the project folder
    cd weather-app

3. Open index.html in your browser.

## API Used

This app uses the OpenWeather API (via RapidAPI) to fetch real-time weather data.

OpenWeather API

🔑 You will need your own API key from RapidAPI.
Replace it inside script.js:

const options = {
  method: "GET",
  headers: {
    "x-rapidapi-key": "YOUR_API_KEY"
  }
};
