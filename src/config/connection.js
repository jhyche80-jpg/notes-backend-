
const mongoose = require('mongoose')

const uri = process.env.MONGODB_URI
async function connectDB() {
    try {
        await mongose.connect(uri)
        console.log('Connected to Mongodb Database', mongoose.connection.name)
    } catch (error) {
        console.error("Mongodb connection error:", error)

    }
    /// error handlin
    mongoose.connection.once('error', (error) => {
        console.error('There is an error with MongoDB ', error)
    })
}

module.exports = connectDB