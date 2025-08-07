async function getWeather() {
    const city = document.getElementById("cityInput").value;
    const apiKey = 'Enter Your Key'; // example — replace with yours
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error("City not found");
        const data = await response.json();

        const weatherHtml = `
        <h2>${data.name}, ${data.sys.country}</h2>
        <p>🌡️ Temperature: ${data.main.temp}°C</p>
        <p>🌥️ Weather: ${data.weather[0].description}</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
      `;

        document.getElementById("weatherResult").innerHTML = weatherHtml;
    } catch (error) {
        document.getElementById("weatherResult").innerHTML = `<p>❌ ${error.message}</p>`;
    }
}
