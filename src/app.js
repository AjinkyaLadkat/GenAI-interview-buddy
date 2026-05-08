// import express
const express = require("express")

// use express() to create an express app. the variable app now becomes main backend object
const app = express()

// allow to read json data in requests
app.use(express.json())

// allows app to be exported and accessed in  other parts of the project
module.exports = app