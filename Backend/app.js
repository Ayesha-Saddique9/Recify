const express = require('express');
const app = express();
const authRouter = require('./routes/auth.routes');
const recepieRouter = require('./routes/recepie.routes');
const aiRouter = require('./routes/ai.routes');
const cors = require('cors');

app.use(express.json());
app.use(cors());
app.use('/api/auth',authRouter);
app.use('/api/recipes',recepieRouter);
app.use('/api',aiRouter);



module.exports = app;