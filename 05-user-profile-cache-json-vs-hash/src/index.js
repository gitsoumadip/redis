import express from 'express';
import Redis from 'ioredis';

const app = express();
app.use(express.json());

const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379");


app.post("/user/:id/json", async (req, res) => {
    const userId = req.params.id;
    const userProfile = req.body;
    await redis.set(`user:${userId}:json`, JSON.stringify(userProfile));
    res.send({ message: "User profile cached as JSON" });
});

app.get("/user/:id/json", async (req, res) => {
    const userId = req.params.id;
    const userProfile = await redis.get(`user:${userId}:json`);
    if (!userProfile) {
        return res.status(404).send({ message: "User profile not found" });
    }
    res.send(JSON.parse(userProfile));
});

app.post("/user/:id/hash", async (req, res) => {
    const userId = req.params.id;
    const userProfile = req.body;
    await redis.hmset(`user:${userId}:hash`, userProfile);
    res.send({ message: "User profile cached as Hash" });
});

app.get("/user/:id/hash", async (req, res) => {
    const userId = req.params.id;
    const userProfile = await redis.hgetall(`user:${userId}:hash`);
    if (Object.keys(userProfile).length === 0) {
        return res.status(404).send({ message: "User profile not found" });
    }
    res.send(userProfile);
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});