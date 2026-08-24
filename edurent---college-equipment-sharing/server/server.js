import dotenv from 'dotenv';
import app from './app.js';
import { connectDB } from './config/db.js';

dotenv.config();

const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

app.listen(PORT, () => {
  console.log(`==================================================`);
  console.log(`EDURENT BACKEND REST API RUNNING ON PORT ${PORT}`);
  console.log(`API Health: http://localhost:${PORT}/api/health`);
  console.log(`==================================================`);
});
