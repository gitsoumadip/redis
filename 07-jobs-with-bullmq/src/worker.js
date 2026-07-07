import { worker } from 'bullmq';
import { connection } from './queue.js';


const workerInstance = new worker('emailQueue', async (job) => {
    console.log(`Processing job ${job.id}:`, job.data);
    await new Promise(resolve => setTimeout(resolve, 2000));
    console.log(`Job ${job.id} completed`);
}, { connection });

workerInstance.on('completed', (job) => {
    console.log(`Job ${job.id} has been completed`);
});

workerInstance.on('failed', (job, err) => {
    console.error(`Job ${job.id} has failed with error:`, err);
});