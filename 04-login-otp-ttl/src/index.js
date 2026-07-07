import express from 'express';
import Redis from 'ioredis';

const app = express();
app.use(express.json());

const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379");

function otpKey(phone) {
    return `otp:${phone}`;
}

app.post('/otp', async (req, res) => {
    const { phone } = req.body;
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    await redis.set(otpKey(phone), otp, 'EX', 50); // Set OTP with a TTL of 5 minutes
    res.json({ message: 'OTP sent successfully', otp }); // In a real application, you would send the OTP via SMS or email
});


app.post('/verify-otp', async (req, res) => {
    const { phone, otp } = req.body;
    const storedOtp = await redis.get(otpKey(phone));

    if (!storedOtp) {
        return res.status(400).json({ error: 'OTP has expired or does not exist' });
    }

    if (storedOtp !== otp) {
        res.status(400).json({ error: 'Invalid OTP' });
    }

    await redis.del(otpKey(phone)); // Delete OTP after successful verification
    res.json({ message: 'OTP verified successfully' });
});

app.get('/otp-status/:phone/ttl', async (req, res) => {
    const { phone } = req.params;
    const ttl = await redis.ttl(otpKey(phone));
    res.json({ ttl });
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});