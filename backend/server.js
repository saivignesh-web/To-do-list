const dns = require('node:dns')
const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
require('dotenv').config()
dns.setServers(['1.1.1.1'])

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// Home route
app.get('/', (req, res) => {
    res.send('Todo List Backend is Running!')
})

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('MongoDB Connected Successfully!')
    })
    .catch((error) => {
        console.log('MongoDB Connection Error:', error)
    })
// Todo Routes
const todoRoutes = require('./routes/todoRoutes')

app.use('/api/todos', todoRoutes)
// Start server
const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})
