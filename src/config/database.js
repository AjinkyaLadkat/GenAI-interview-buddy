// import mongoose
// mognoose is a package used to connect the express server and mongodb database
const mongoose = require("mongoose")

// function that connects to db
async function connectToDB() {
    try {

        // connect() function is used to connect to a database. the link for database is passed as an argument
        await mongoose.connect(process.env.MONGO_URI)

        console.log("Database connected succesfully")
    } catch (err) {
        console.log(err)
    }
}

// export the connection module
module.exports = connectToDB