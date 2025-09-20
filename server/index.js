require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./src/config/db');

const app = express();
const PORT = process.env.PORT || 5000;

// connect DB
connectDB();

app.use(cors());
app.use(express.json());

// routes
app.use('/api/auth', require('./src/routes/auth'));
app.use('/api/sweets', require('./src/routes/sweets'));

app.get('/', (req, res) => res.send('Sweet Shop API is running'));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

module.exports = app; // exported for testing


