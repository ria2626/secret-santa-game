const express = require('express');
const cors = require('cors');
const app = express();
const routes = require('./routes/AssignmentRoutes');
app.use(cors());
app.use('/api',routes);
module.exports = app;