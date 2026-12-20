const express = require('express');
const app = express();
const authRouter = require('./routes/auth.routes');
const recepieRouter = require('./routes/recepie.routes');
const aiRouter = require('./routes/ai.routes');
const cors = require('cors');

app.use(express.json());
app.use(cors({
  origin: ["https://recify-frontend.vercel.app", "http://localhost:5173"],
  credentials: true
}))
app.use('/api/auth',authRouter);
app.use('/api/recipes',recepieRouter);
app.use('/api',aiRouter);



module.exports = app;