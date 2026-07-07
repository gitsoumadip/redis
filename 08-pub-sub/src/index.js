import express from 'express';
import Redis from 'ioredis';

const app = express();
app.use(express.json());

const publisher = new Redis(process.env.REDIS_URL || "redis://localhost:6379");

app.post("/notification", async (req, res) => {
    const payload = {
        title: req.body.title,
        userId: req.body.userId,
        message: req.body.message,
        createdAt: new Date(),
    };
    const receivers = await publisher.publish("notifaction", JSON.stringify(payload));
    res.send("Notification sent to " + receivers + " receivers");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});