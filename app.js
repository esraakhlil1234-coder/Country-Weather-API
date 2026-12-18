const readline = require("readline");
require("dotenv").config();

// Create interface to read input from terminal
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Get API Key from environment variables
const API_KEY = process.env.WEATHER_API_KEY;

// Ask user to enter country name
rl.question("Please enter a country name: ", async (country) => {

    try {

        // Check if API Key exists
        if (!API_KEY) {
            throw new Error("API Key is missing. Please check your .env file.");
        }

        // Check if country name is empty
        if (!country.trim()) {
            throw new Error("Country name cannot be empty.");
        }

        console.log("\nFetching weather information...\n");

        // Send request to WeatherAPI
        const response = await fetch(
            `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${encodeURIComponent(country)}`
        );

        // Handle API errors
        if (response.status === 401 || response.status === 403) {
            throw new Error("Invalid API Key. Please check your token.");
        }

        if (response.status === 400) {
            throw new Error("Country not found. Please enter a valid country name.");
        }

        if (!response.ok) {
            throw new Error(`API Error: ${response.status}`);
        }

        // Convert response to JSON
        const data = await response.json();

        // Extract required information
        const countryName = data.location.country;
        const temperature = data.current.temp_c;
        const latitude = data.location.lat;
        const longitude = data.location.lon;

        // Display results
        console.log("==================================");
        console.log("       WEATHER INFORMATION");
        console.log("==================================");
        console.log(`Country     : ${countryName}`);
        console.log(`Temperature : ${temperature} °C`);
        console.log(`Latitude    : ${latitude}`);
        console.log(`Longitude   : ${longitude}`);
        console.log("==================================");

    } catch (error) {

        // Handle different types of errors
        if (error.name === "TypeError") {
            console.log("\nNetwork Error: Please check your internet connection.");
        } else {
            console.log(`\nError: ${error.message}`);
        }

    } finally {

        // Close terminal interface
        rl.close();

    }

});