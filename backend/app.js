import express from 'express';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import cors from 'cors';

dotenv.config();

import connectDB from './src/config/mongo.config.js';
import authRouter from './src/router/auth.route.js'
import shortURLRouter from './src/router/shortURL.route.js';

const app = express();

app.listen(process.env.PORT || 5000, () => {
  connectDB();
  console.log(`Server running on port ${process.env.PORT || 5000}`);
});

app.use(cors({
  origin: ["http://localhost:5173"],
  credentials: true
}));
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use("/api/user", authRouter);
app.use("/api", shortURLRouter);