import express from 'express';

import  userRoutes  from './Routes/userRoutes.js'
import sequelize from './config/db.js'; 

const app = express();

app.use(express.json()); // to parse JSON request bodies
app.use((req, res, next) => {
  console.log("👉 Incoming request:", req.method, req.url);
  next();
});


app.use('/api', userRoutes); // mount routes


app.use((req, res, next) => {
  console.log("👉 Incoming:", req.method, req.url);
  next();
});

// Sync Sequelize and start server
const PORT = process.env.PORT || 5000;

sequelize.sync({ alter: true }).then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
  });
}).catch((err) => {
  console.error('❌ Failed to sync database:', err);
});