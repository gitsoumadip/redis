# Redis Practice Projects

This repository is a collection of hands-on Redis implementations covering different patterns, configurations, and use cases, inspired by the "Chai aur Code" Redis series. It demonstrates how to integrate Redis with Node.js/Express, MongoDB, and queue processors (like BullMQ).

---

## 🚀 Prerequisites

Before running any of the projects, ensure you have the following installed:
* [Node.js](https://nodejs.org/) (v18 or higher recommended)
* [Docker & Docker Compose](https://www.docker.com/) (to run Redis and MongoDB)

---

## 🛠️ Infrastructure Setup

The project includes a `docker-compose.yml` file to spin up localized instances of **Redis** and **MongoDB**.

To start the database services in the background:
```bash
docker compose up -d
```

This starts:
* **Redis**: Running on `localhost:6379`
* **MongoDB**: Running on `localhost:27017`

---

## 📁 Repository Structure & Chapters

Each directory covers a specific concept or application pattern using Redis:

### 1. `01.foundation of redis`
* High-level concepts and introduction to Redis data structures.

### 2. `02.-setup-local-redis`
* Basic configurations and connection settings for interacting with local Redis instances.

### 3. `03-site-banner`
* Implementing site-wide dynamic banner configuration caching using Redis key-value pairs.

### 4. `04-login-otp-ttl`
* Implementing temporary OTP generation with automatic expiration using Redis's Time-To-Live (TTL) feature.

### 5. `05-user-profile-cache-json-vs-hash`
* Comparing caching strategies: storing user profiles as serialized JSON strings vs using structured Redis Hashes (`HSET`/`HGET`).

### 6. `06-email-quese`
* A lightweight custom-built queue system using Redis lists (`LPUSH` / `RPOPLPUSH`) for handling async email payloads.

### 7. `07-jobs-with-bullmq`
* Robust background job queue processor built using the **BullMQ** library, handling exponential backoff retries and worker execution.

### 8. `08-pub-sub`
* Real-time notifications using the Redis Publisher/Subscriber (Pub/Sub) pattern.
* **Testing**: Includes an automated integration test script. To run:
  ```bash
  cd 08-pub-sub
  npm install
  node test.js
  ```

---

## 📝 Redis Command Reference (Live Leaderboard)

Useful commands for building a real-time leaderboard using **Sorted Sets (ZSET)**:

* **Add/Update Score**:
  ```redis
  ZADD leaderboard <score> <username>
  ```
* **Retrieve Score**:
  ```redis
  ZSCORE leaderboard <username>
  ```
* **Retrieve Rankings** (High to Low):
  ```redis
  ZREVRANGE leaderboard 0 -1 WITHSCORES
  ```
* **Get Rank** (Low to High, 0-indexed):
  ```redis
  ZRANK leaderboard <username>
  ```
* **Get Reverse Rank** (High to Low, 0-indexed):
  ```redis
  ZREVRANK leaderboard <username>
  ```
* **Increment Score**:
  ```redis
  ZINCRBY leaderboard <increment-amount> <username>
  ```
