// imports dotenv, the config() function allows us to use vairables decalred inside .env file
require("dotenv").config()

// imports the created backend object called 'app'
const app = require("./src/app")

// import the database connection function
const connectToDB = require("./src/config/database")

// connect to database
connectToDB()

// starts the backend server and logs the given text
app.listen(3000,()=>{
    console.log("Server running on port 30000")
})