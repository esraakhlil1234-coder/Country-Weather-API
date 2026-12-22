const readline = require("readline")

const forecast = require("./data/forecast")

const geocode = require("./data/geocode")

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question("Enter country name: ", (country) => {

    if (country.trim() == "") {

        console.log("Please enter a country name")

        rl.close()

    } else {

        geocode(country, (error, data) => {

            if (error) {

                console.log("ERROR:", error)

            } else {

                forecast(data.latitude, data.longitude, (error, data) => {

                    if (error) {

                        console.log("ERROR:", error)

                    } else {

                        console.log("Country Weather Information")

                        console.log("Temperature:", data.temperature, "C")

                        console.log("Latitude:", data.latitude)

                        console.log("Longitude:", data.longitude)

                    }

                    rl.close()

                })

            }

        })

    }

})