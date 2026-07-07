import express from 'express';
import Redis from 'ioredis';

const app = express();
app.use(express.json());

const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379");

const QUEUE_KEY = "queue:email";

app.post("/emails", async (req, res) => {
    const job = {
        to: req.body.to,
        subject: req.body.subject,
        body: req.body.body,
    };
    await redis.lpush(QUEUE_KEY, JSON.stringify(job));
    res.json({ queued: true, job });
});


app.get("/emails/process-one", async (req, res) => {
    const job = await redis.rpop(QUEUE_KEY);
    if (job) {
        res.json({ job: JSON.parse(job) });
    } else {
        res.json({ job: null });
    }
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});