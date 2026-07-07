import { spawn } from 'child_process';
import assert from 'assert';
import http from 'http';

function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function runTest() {
    console.log("Starting integration test for pub-sub...");
    const testPort = "3005";

    // 1. Start subscriber
    const subscriber = spawn('node', ['src/subscriber.js'], {
        env: { ...process.env, REDIS_URL: "redis://localhost:6379" }
    });

    let subscriberOutput = '';
    subscriber.stdout.on('data', (data) => {
        const str = data.toString();
        console.log('[Subscriber]:', str.trim());
        subscriberOutput += str;
    });

    subscriber.stderr.on('data', (data) => {
        console.error('[Subscriber Error]:', data.toString());
    });

    // 2. Start publisher server on testPort
    const server = spawn('node', ['src/index.js'], {
        env: { ...process.env, REDIS_URL: "redis://localhost:6379", PORT: testPort }
    });

    let serverOutput = '';
    server.stdout.on('data', (data) => {
        const str = data.toString();
        console.log('[Server]:', str.trim());
        serverOutput += str;
    });

    server.stderr.on('data', (data) => {
        console.error('[Server Error]:', data.toString());
    });

    // Wait for server and subscriber to connect to Redis and start Express
    await wait(2000);

    // 3. Send POST request to publisher on testPort
    const postData = JSON.stringify({
        title: "Test Title",
        userId: "user_123",
        message: "Hello from Redis Pub/Sub Test!"
    });

    const options = {
        hostname: 'localhost',
        port: testPort,
        path: '/notification',
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Content-Length': Buffer.byteLength(postData)
        }
    };

    const req = http.request(options, (res) => {
        let data = '';
        res.on('data', (chunk) => {
            data += chunk;
        });
        res.on('end', () => {
            console.log('[HTTP Response]:', data);
            assert.ok(data.includes("Notification sent to"));
        });
    });

    req.on('error', (e) => {
        console.error(`❌ HTTP request failed: ${e.message}`);
        subscriber.kill();
        server.kill();
        process.exit(1);
    });

    req.write(postData);
    req.end();

    // Wait for the pub/sub message to be routed and processed
    await wait(2000);

    // Clean up processes
    subscriber.kill();
    server.kill();

    // 4. Assert subscriber received the message with expected fields
    console.log("Checking subscriber logs...");
    assert.ok(subscriberOutput.includes("Received message from notifaction"));
    assert.ok(subscriberOutput.includes("Processing notification for user user_123: Hello from Redis Pub/Sub Test!"));

    console.log("\n✅ Integration test passed successfully!");
    process.exit(0);
}

runTest().catch(err => {
    console.error("❌ Test failed:", err);
    process.exit(1);
});
