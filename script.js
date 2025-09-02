async function getWeather() {
    let city = document.getElementById("cityInput").value;
    if (!city) {
        alert("Please enter a city!");
        return;
    }

    const url = `https://open-weather13.p.rapidapi.com/city/${city}/EN`;
    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': 'b126d85474mshe64f1aa4d8742e9p19b32ajsn2a2e19b22508',
            'x-rapidapi-host': 'open-weather13.p.rapidapi.com'
        }
    };

    // Show loader
    document.getElementById("loader").style.display = "block";
    document.getElementById("weatherResult").innerHTML = "";

    try {
        const response = await fetch(url, options);
        if (!response.ok) {
            throw new Error("City not found");
        }
        const result = await response.json();

        // Hide loader
        document.getElementById("loader").style.display = "none";

        // Build Bootstrap card with DOM
        let card = document.createElement("div");
        card.className = "card text-center shadow";

        let cardBody = document.createElement("div");
        cardBody.className = "card-body";

        let cityName = document.createElement("h4");
        cityName.className = "card-title fw-bold";
        cityName.innerText = `${result.name}, ${result.sys.country}`;

        let temp = document.createElement("p");
        temp.className = "card-text fs-4";
        temp.innerText = `🌡️ ${result.main.temp} °C`;

        let feelsLike = document.createElement("p");
        feelsLike.innerText = `Feels like: ${result.main.feels_like} °C`;

        let humidity = document.createElement("p");
        humidity.innerText = `💧 Humidity: ${result.main.humidity}%`;

        let wind = document.createElement("p");
        wind.innerText = `💨 Wind Speed: ${result.wind.speed} m/s`;

        cardBody.append(cityName, temp, feelsLike, humidity, wind);
        card.appendChild(cardBody);

        document.getElementById("weatherResult").appendChild(card);

    } catch (error) {
        document.getElementById("loader").style.display = "none";
        document.getElementById("weatherResult").innerHTML =
            `<div class="alert alert-danger">${error.message}</div>`;
    }
}
getWeather();
