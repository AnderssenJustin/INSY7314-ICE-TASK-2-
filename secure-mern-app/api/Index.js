require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const movieRoutes = require('./routes/movieRoutes');
const errorHandler = require('./middleware/errorHandler');

const PORT = process.env.PORT || 4000;
const app = express();


app.use(helmet()); 
app.use(express.json());

// CORS Configuration
const corsOptions = {
    origin: 'http://localhost:3000',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
    optionsSuccessStatus: 200
};

app.use(cors(corsOptions));


app.get("/", (req, res) => {
    res.send(process.env.APP_NAME || 'Movie API');
});


app.get('/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});


app.post('/message', (req, res) => {
    const { message } = req.body;
    
    if (!message) {
        return res.status(400).json({ error: 'Message is required' });
    }
    
    if (typeof message !== 'string') {
        return res.status(400).json({ error: 'Message must be a string' });
    }
    
    res.json({ 
        received: message,
        timestamp: new Date().toISOString()
    });
});


app.post('/submit', (req, res) => {
    const { name, message } = req.body;

    // Validation
    if (!name || !message) {
        return res.status(400).json({ error: 'All fields required (name and message)' });
    }

    if (typeof name !== 'string' || typeof message !== 'string') {
        return res.status(400).json({ error: 'Name and message must be text values' });
    }

    if (name.length > 50) {
        return res.status(400).json({ error: 'Name too long (max 50 characters)' });
    }

    if (name.length < 2) {
        return res.status(400).json({ error: 'Name too short (min 2 characters)' });
    }

    if (message.length > 500) {
        return res.status(400).json({ error: 'Message too long (max 500 characters)' });
    }

    if (message.length < 1) {
        return res.status(400).json({ error: 'Message cannot be empty' });
    }

    res.status(200).json({
        message: 'Data received successfully',
        data: { 
            name: name.trim(), 
            message: message.trim() 
        },
        timestamp: new Date().toISOString()
    });
});



// Movie routes
app.use('/api/movies', movieRoutes);



// Central Error Handler
app.use(errorHandler);

// 404 Handler for undefined routes
app.use((req, res) => {
    res.status(404).json({ 
        error: 'Route not found',
        message: `Cannot ${req.method} ${req.url}`
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Movie API running on port ${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
    
});