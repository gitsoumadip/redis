import Redis from "ioredis";

const subscriber = new Redis(process.env.REDIS_URL || "redis://localhost:6379");

subscriber.subscribe('notifaction', (err, count) => {
    if (err) {
        console.error("Error subscribing to channel:", err);
    } else {
        console.log(`Subscribed to ${count} channel`);
    }
});

subscriber.on('message', (channel, message) => {
    console.log(`Received message from ${channel}: ${message}`);
    const notifaction = JSON.parse(message);
    console.log(`Processing notification for user ${notifaction.userId}: ${notifaction.message}`);
});