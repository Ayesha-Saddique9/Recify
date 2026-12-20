require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');

connectDB();
if (require.main === module) {
  app.listen(5000, () => {
    console.log("Server running")
  })
}

module.exports = app;