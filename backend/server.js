const express = require('express');
const cors = require('cors');
const db = require('./db');
const taskroutes = require('./routes/taskroutes');
const insightroutes = require('./routes/insightroutes');
const app = express();
const PORT = 5000;
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Task Tracker API Running!');
});

app.use('/tasks', taskroutes);
app.use('/insights', insightroutes);

app.listen(PORT, () => {
    console.log(`\n Server running on http://localhost:${PORT}`);
    console.log(`Connect frontend to this port.\n`);
});
