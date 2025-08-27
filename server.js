import express from 'express';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import User from './models/Users.js';
import allUsers from './routes/users.js';
import getAUser from './routes/users.js';
import createNewUser from './routes/users.js';
import updateNewUserById from './routes/users.js';
import deleteNewUserById from './routes/users.js';

dotenv.config();

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Welcome to the Blog API!');
});

app.use('/api', allUsers); // Use the users routes
app.use('/api', getAUser); // Use the user routes
app.use('/api', createNewUser); // Use the user routes
app.use('/api', updateNewUserById); // Use the user routes
app.use('/api', deleteNewUserById); // Use the user routes









// Connect to the database
connectDB();

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
