const express = require('express');
const mysql = require('mysql');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// MySQL connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', 
    database: 'normalization',
    port:3306
});

db.connect((err) => {
    if (err) {
        console.error('Error connecting to MySQL:', err);
        return;
    }
    console.log('Connected to MySQL database');
});

// API endpoint to fetch agents
app.get('/api/agents', (req, res) => {
    const query = 'SELECT * FROM agents';
    db.query(query, (err, results) => {
        if (err) {
            console.error('Error fetching agents:', err);
            res.status(500).json({ error: 'Failed to fetch agents' });
            return;
        }
        res.json(results);
    });
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});