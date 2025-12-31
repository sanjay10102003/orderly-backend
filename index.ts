import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import rateLimit from 'express-rate-limit';
import transaction from './src/middleware/transaction.middleware';
import { Routes } from './src/routes';

const https = require("https");
const app = express();


const port = process.env.PORT || 8000;

const limiter = rateLimit({
    windowMs: 1 * 60 * 1000, // 1 minute
    max: 1000, // Limit each IP to 100 requests per `window` (here, per 1 minute)
    standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
    legacyHeaders: false, // Disable the `X-RateLimit-*` headers
});

// Handle CORS
app.use(cors());

// Log all transactions
app.use(transaction);

app.use(limiter);

// Body-parser middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.use('/api', new Routes().router);

app.listen(port, () => {
        console.log(`Server is running at port ${port}`);
});