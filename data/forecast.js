const request = require("request")

require("dotenv").config()

const forecast = (latitude, longitude, callback) => {

    const url = "https://api.weatherapi.com/v1/current.json?key="
    + process.env.WEATHER_API_KEY
    + "&q=" + latitude + "," + longitude

    request({ url, json: true }, (error, response) => {

        if (error) {

            callback("unable to connect weather api service", undefined)

        } else if (response.body.error) {

            callback(response.body.error.message, undefined)

        } else {

            callback(undefined, {
                temperature: response.body.current.temp_c,
                latitude: response.body.location.lat,
                longitude: response.body.location.lon
            })

        }

    })

}

module.exports = forecast