# Distributed Job & Workflow Platform

A production-oriented distributed job processing platform designed to execute long-running and asynchronous workloads reliably using APIs, persistent job state, message queues, and scalable worker processes.

> 🚧 **Status:** Under active development

---

## 🎯 Problem

Long-running tasks should not be executed directly inside an API request.

If an API server performs heavy work synchronously, requests can become slow, server resources can be blocked, and failures become harder to recover from.

This project separates **request handling** from **job execution** using asynchronous processing and worker-based architecture.

---

## 🏗️ Architecture

### Target Architecture

```text
                    ┌──────────────┐
                    │    Client    │
                    └──────┬───────┘
                           │ HTTP
                           ▼
                    ┌──────────────┐
                    │  Fastify API │
                    │   Node.js    │
                    └──────┬───────┘
                           │
                  ┌────────┴────────┐
                  ▼                 ▼
           ┌─────────────┐   ┌─────────────┐
           │ PostgreSQL  │   │    MQueue   │
           │             │   │             │
           │ Job State   │   │ Pending Work│
           └─────────────┘   └──────┬──────┘
                                    │
                         ┌──────────┼──────────┐
                         ▼          ▼          ▼
                     Worker 1   Worker 2   Worker 3
                         │          │          │
                         └──────────┼──────────┘
                                    ▼
                              Execute Jobs
```

The system will eventually support horizontal worker scaling, retries, failure recovery, scheduling, idempotency, observability, and rate limiting.

---

## 🧠 Core Concepts

### Job vs Execution

A **Job** represents the logical task.

An **Execution** represents one attempt to execute that task.

```text
Job: Generate Report

Attempt 1 → FAILED
Attempt 2 → FAILED
Attempt 3 → SUCCESS
```

This separation allows the platform to track retries and execution history independently.

### Database vs Queue

**PostgreSQL** stores durable job state and execution history.

**The queue** stores work waiting to be processed.

```text
Database → What is the state of the job?
Queue    → What work needs to be processed?
Worker   → Who performs the work?
```

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| TypeScript | Application language |
| Node.js | Backend runtime |
| Fastify | HTTP API framework |
| PostgreSQL | Persistent database |
| Docker | Containerization |
| Docker Compose | Local infrastructure |
| WSL / Ubuntu | Linux development environment |
| Git / GitHub | Version control |

Planned technologies:

- Redis
- Message broker
- Vitest
- Pino
- Prometheus
- OpenTelemetry
- Docker-based deployment
- Cloud infrastructure

---

## 📁 Project Structure

```text
distributed-job-workflow-platform/
│
├── src/
│   ├── config/
│   │   └── env.ts
│   │
│   ├── db/
│   │   └── client.ts
│   │
│   ├── modules/
│   │   └── jobs/
│   │       ├── job.routes.ts
│   │       ├── job.schema.ts
│   │       └── job.service.ts
│   │
│   ├── app.ts
│   └── server.ts
│
├── docker-compose.yml
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── tsconfig.json
```

---

## 🗄️ Database Design

### `jobs`

Stores the logical job and its current state.

```text
id
user_id
name
type
payload
status
priority
created_at
updated_at
```

### `job_executions`

Stores individual execution attempts.

```text
id
job_id
attempt_number
worker_id
status
started_at
finished_at
error
```

Relationship:

```text
jobs
  │
  │ 1
  │
  │ N
  ▼
job_executions
```

---

## 🔄 Job Lifecycle

The planned lifecycle is:

```text
CREATED
   ↓
QUEUED
   ↓
RUNNING
   ↓
SUCCESS
```

Failure path:

```text
RUNNING
   ↓
FAILED
   ↓
RETRYING
   ↓
RUNNING
```

Future terminal states may include:

```text
CANCELLED
DEAD_LETTERED
```

---

## 🚀 Development Roadmap

### Phase 1 — Foundation
- [x] Initialize TypeScript + Node.js project
- [x] Configure Docker Compose
- [x] Run PostgreSQL 17
- [x] Configure WSL / Ubuntu
- [x] Initialize Git repository
- [x] Push project to GitHub
- [ ] Create database schema
- [ ] Connect Node.js to PostgreSQL

### Phase 2 — Job API
- [ ] `POST /jobs`
- [ ] `GET /jobs/:id`
- [ ] Request validation
- [ ] Job status management
- [ ] Error handling
- [ ] API documentation

### Phase 3 — Asynchronous Processing
- [ ] Message queue
- [ ] Worker process
- [ ] Job acknowledgement
- [ ] Worker concurrency
- [ ] Graceful shutdown

### Phase 4 — Reliability
- [ ] Retries
- [ ] Exponential backoff
- [ ] Dead-letter queue
- [ ] Idempotency
- [ ] Failure recovery
- [ ] Job timeouts

### Phase 5 — Distributed Systems
- [ ] Job priorities
- [ ] Scheduling
- [ ] Rate limiting
- [ ] Horizontal worker scaling
- [ ] Distributed coordination

### Phase 6 — Production Engineering
- [ ] Structured logging
- [ ] Metrics
- [ ] Distributed tracing
- [ ] Health checks
- [ ] Load testing
- [ ] Dockerized deployment
- [ ] CI/CD

---

## 🧪 Engineering Goals

This project is being developed with a focus on real production engineering rather than a basic CRUD implementation.

Key areas:

- Reliability
- Fault tolerance
- Concurrency
- Scalability
- Data consistency
- Idempotency
- Observability
- Performance
- Security
- Failure recovery

---

## 📊 Planned Performance Testing

The system will eventually be evaluated using:

- Request throughput
- Job throughput
- p50 / p95 / p99 latency
- Worker utilization
- Queue latency
- Retry rates
- Failure rates
- Database performance
- Behavior under load

---

## 🔐 Security Considerations

Planned security measures include:

- Authentication and authorization
- Input validation
- Rate limiting
- Secure secret management
- Least-privilege access
- Protection against duplicate job execution
- Audit logging
- Secure worker execution

---

## 📚 What I'm Learning

This project is being built to develop practical understanding of:

- Backend engineering
- Distributed systems
- Database design
- Asynchronous processing
- Message queues
- Worker pools
- Concurrency
- Fault tolerance
- System design
- Observability
- Production deployment

The goal is not only to build the system, but to understand the design decisions and trade-offs behind it.

---

## 📌 Current Status

**Current milestone:** Project foundation completed.

The local development environment is configured with:

```text
Windows
  └── WSL / Ubuntu
        └── Docker
              └── PostgreSQL 17
```

The backend application layer and asynchronous job-processing system are currently under development.

---

## 👤 Author

**Bhavya Sri**

Computer Science & Engineering  
NIT Andhra Pradesh

---

## 📄 License

This project is currently intended as an educational and portfolio project.
