import express from 'express';
import Redis from 'ioredis';
import { emailQueue } from './queue.js';

const app = express();
app.use(express.json());

app.post("/emails", async (req, res) => {
    const jobData = emailQueue.add('email', {
        to: req.body.to,
        subject: req.body.subject,
        body: req.body.body,
    }, {
        attempts: 3, // Number of retry attempts
        backoff: {
            type: 'exponential', // Backoff strategy
            delay: 5000, // Initial delay in milliseconds
        },
    });
    res.json({ queued: true , job: jobData });
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});