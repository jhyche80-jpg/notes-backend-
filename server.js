require('dotenv').config();
const connectDB = require('./src/config/connection');
connectDB()
const express = require('express');
const cors = require('cors');
const notesRouter = require('./src/routes/noteRouter');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cors({ origin: process.env.CLIENT_ORIGIN }));
app.use('/api/notes', notesRouter);

app.get('/', (req, res) => {
    res.send('Welcome to my API!');
});

app.listen(PORT, () => {
    console.log(`Server is listening @ http://localhost:${PORT}`);
});