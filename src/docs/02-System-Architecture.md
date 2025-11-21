# System Architecture Design
## Aiyra Hotel Property Management System

**Version:** 1.0.0  
**Date:** January 10, 2025  
**Architecture Owner:** Engineering Team

---

## 1. Architecture Overview

Aiyra PMS is built as a modern, cloud-native, multi-tenant SaaS application following microservices architecture principles with a focus on scalability, reliability, and real-time performance.

### 1.1 Architecture Principles
- **Cloud-Native:** Designed for cloud deployment (AWS/GCP/Azure)
- **Multi-Tenant:** Single application instance serves multiple hotels
- **API-First:** All functionality exposed via RESTful APIs
- **Real-Time:** WebSocket for live updates
- **Scalable:** Horizontal scaling for growth
- **Resilient:** Fault-tolerant with graceful degradation
- **Secure:** Security by design at every layer

---

## 2. Technology Stack

### 2.1 Frontend Layer
```
Framework: React 18.x with TypeScript
UI Library: Tailwind CSS 4.0 + ShadCN/UI Components
State Management: React Context API + React Query
Real-Time: Socket.IO Client
Build Tool: Vite
Package Manager: npm/pnpm
Testing: Jest + React Testing Library + Cypress
```

**Key Libraries:**
- `recharts` - Charts and analytics
- `lucide-react` - Icons
- `sonner` - Toast notifications
- `react-hook-form` - Form management
- `zod` - Schema validation
- `date-fns` - Date manipulation

### 2.2 Backend Layer (Recommended Stack)
```
Runtime: Node.js 20.x LTS
Framework: NestJS (TypeScript)
API: RESTful + GraphQL (optional)
Real-Time: Socket.IO Server
Authentication: Passport.js + JWT
Validation: class-validator + class-transformer
ORM: Prisma or TypeORM
Task Queue: Bull (Redis-based)
Caching: Redis
```

**Alternative Stack Options:**
```
Option 2: Python
  - Framework: FastAPI
  - ORM: SQLAlchemy
  - Task Queue: Celery
  - Real-Time: FastAPI WebSockets

Option 3: Go
  - Framework: Gin or Echo
  - ORM: GORM
  - Real-Time: Gorilla WebSocket
```

### 2.3 Database Layer
```
Primary Database: PostgreSQL 15.x
  - ACID compliance
  - JSON support for flexible schemas
  - Full-text search
  - Excellent performance
  - Strong community

Read Replicas: PostgreSQL (2-3 replicas)
  - Reporting queries
  - Analytics
  - Backup/disaster recovery

Cache Layer: Redis 7.x
  - Session storage
  - API response caching
  - Real-time data caching
  - Rate limiting
  - Queue management

Search Engine: Elasticsearch (optional)
  - Guest search
  - Reservation search
  - Full-text search across entities
```

### 2.4 Infrastructure & DevOps
```
Cloud Platform: AWS (Primary recommendation)
  Compute: ECS Fargate or EKS (Kubernetes)
  Database: RDS PostgreSQL (Multi-AZ)
  Cache: ElastiCache Redis
  Storage: S3 (backups, documents, images)
  CDN: CloudFront
  Load Balancer: Application Load Balancer (ALB)
  DNS: Route 53
  Monitoring: CloudWatch
  Secrets: AWS Secrets Manager

Container: Docker
Orchestration: Kubernetes or AWS ECS
CI/CD: GitHub Actions or GitLab CI
Monitoring: Datadog or New Relic
Logging: ELK Stack (Elasticsearch, Logstash, Kibana)
APM: New Relic or Datadog APM
Error Tracking: Sentry
```

### 2.5 Third-Party Services
```
Payment Gateway: Stripe (primary), PayPal, Square
Email: SendGrid or AWS SES
SMS: Twilio
File Storage: AWS S3
Analytics: Google Analytics, Mixpanel
Customer Support: Intercom or Zendesk
Uptime Monitoring: Pingdom or StatusCake
```

---

## 3. System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                          USER LAYER                                  │
│                                                                       │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐              │
│  │ Web Browser  │  │Mobile Browser│  │  Mobile App  │              │
│  │  (Desktop)   │  │   (iOS/And)  │  │   (Future)   │              │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘              │
│         │                  │                  │                       │
└─────────┼──────────────────┼──────────────────┼───────────────────────┘
          │                  │                  │
          └──────────────────┴──────────────────┘
                             │
┌────────────────────────────┼─────────────────────────────────────────┐
│                       CDN / CLOUDFRONT                                │
│         (Static Assets: JS, CSS, Images, Fonts)                      │
└────────────────────────────┬─────────────────────────────────────────┘
                             │
┌────────────────────────────┼─────────────────────────────────────────┐
│                   APPLICATION LOAD BALANCER (ALB)                     │
│                      SSL/TLS Termination                              │
│                      Health Checks                                    │
│                      Request Routing                                  │
└────────────────────────────┬─────────────────────────────────────────┘
                             │
          ┌──────────────────┴──────────────────┐
          │                                      │
┌─────────▼──────────┐              ┌───────────▼────────┐
│  FRONTEND SERVICE  │              │  API GATEWAY       │
│  (React SPA)       │              │  (NestJS/FastAPI)  │
│                    │              │                    │
│  • Served via      │              │  • Authentication  │
│    Nginx/S3        │              │  • Rate Limiting   │
│  • SSR (optional)  │              │  • Request         │
│  • PWA Support     │              │    Validation      │
└────────────────────┘              │  • Logging         │
                                    │  • Routing         │
                                    └──────────┬─────────┘
                                               │
                    ┌──────────────────────────┼──────────────────────────┐
                    │                          │                          │
         ┌──────────▼─────────┐    ┌──────────▼─────────┐    ┌──────────▼─────────┐
         │ AUTH SERVICE       │    │ CORE PMS SERVICE   │    │ INTEGRATION SVC    │
         │                    │    │                    │    │                    │
         │ • User Auth        │    │ • Reservations     │    │ • OTA Connector    │
         │ • JWT Management   │    │ • Check-In/Out     │    │ • Channel Manager  │
         │ • 2FA              │    │ • Rates Management │    │ • RMS Integration  │
         │ • Session Mgmt     │    │ • Room Assignment  │    │ • Payment Gateway  │
         │ • RBAC             │    │ • Guest Management │    │ • Email/SMS        │
         └────────────────────┘    │ • Housekeeping     │    │ • Webhooks         │
                                   │ • Reports          │    └────────────────────┘
                                   │ • Dashboard        │
                                   └──────────┬─────────┘
                                              │
                    ┌─────────────────────────┼─────────────────────────┐
                    │                         │                         │
         ┌──────────▼─────────┐    ┌─────────▼────────┐    ┌──────────▼─────────┐
         │ ANALYTICS SERVICE  │    │ NOTIFICATION SVC │    │ BACKGROUND JOBS    │
         │                    │    │                  │    │                    │
         │ • Metrics          │    │ • Email Queue    │    │ • Scheduled Tasks  │
         │ • Reports Gen      │    │ • SMS Queue      │    │ • OTA Sync         │
         │ • Data Warehouse   │    │ • Push Notif     │    │ • Report Gen       │
         │ • ML Models        │    │ • Templates      │    │ • Backup Tasks     │
         └────────────────────┘    └──────────────────┘    │ • Data Cleanup     │
                                                            └────────────────────┘
                                              │
┌─────────────────────────────────────────────┼─────────────────────────────────┐
│                           DATA LAYER                                           │
│                                             │                                  │
│  ┌──────────────────┐     ┌────────────────▼───────┐     ┌─────────────────┐ │
│  │  PRIMARY DB      │────▶│   READ REPLICAS        │     │  REDIS CLUSTER  │ │
│  │  (PostgreSQL)    │     │   (PostgreSQL)         │     │                 │ │
│  │                  │     │                        │     │ • Session Cache │ │
│  │ • Hotels         │     │ • For Analytics        │     │ • API Cache     │ │
│  │ • Rooms          │     │ • For Reports          │     │ • Rate Limiting │ │
│  │ • Reservations   │     │ • Read-only Queries    │     │ • Bull Queues   │ │
│  │ • Guests         │     │                        │     │ • WebSocket     │ │
│  │ • Rates          │     └────────────────────────┘     └─────────────────┘ │
│  │ • Users          │                                                         │
│  │ • Audit Logs     │     ┌─────────────────────────┐    ┌─────────────────┐ │
│  │ • Integrations   │     │  ELASTICSEARCH          │    │  AWS S3         │ │
│  │                  │     │  (Optional)             │    │                 │ │
│  │ Master Database  │     │                         │    │ • Backups       │ │
│  │ Multi-AZ         │     │ • Guest Search          │    │ • Documents     │ │
│  │ Auto-Backup      │     │ • Full-Text Search      │    │ • Images        │ │
│  └──────────────────┘     │ • Log Aggregation       │    │ • Reports       │ │
│                           └─────────────────────────┘    └─────────────────┘ │
└────────────────────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────────────────────┐
│                         EXTERNAL INTEGRATIONS                                   │
│                                                                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ Booking.com  │  │   Expedia    │  │   Airbnb     │  │  Hotels.com  │      │
│  │   (OTA)      │  │    (OTA)     │  │    (OTA)     │  │    (OTA)     │      │
│  └──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘      │
│                                                                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │  SiteMinder  │  │   Cloudbeds  │  │    Duetto    │  │     Stripe   │      │
│  │ (Channel Mgr)│  │(Channel Mgr) │  │    (RMS)     │  │  (Payment)   │      │
│  └──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘      │
│                                                                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐                         │
│  │   SendGrid   │  │    Twilio    │  │  Datadog     │                         │
│  │   (Email)    │  │    (SMS)     │  │ (Monitoring) │                         │
│  └──────────────┘  └──────────────┘  └──────────────┘                         │
└────────────────────────────────────────────────────────────────────────────────┘
```

---

## 4. Detailed Component Architecture

### 4.1 Frontend Architecture (React)

```
src/
├── components/           # React components
│   ├── Dashboard/       # Dashboard module
│   ├── FrontDesk/       # Front Desk module
│   ├── Rates/           # Rates module
│   ├── Housekeeping/    # Housekeeping module
│   ├── Reports/         # Reports module
│   ├── Administration/  # Admin module
│   ├── common/          # Shared components
│   └── ui/              # UI component library (ShadCN)
├── contexts/            # React contexts
│   ├── AuthContext.tsx
│   ├── PMSContext.tsx   # Centralized state
│   └── WebSocketContext.tsx
├── hooks/               # Custom React hooks
│   ├── useAuth.ts
│   ├── usePMS.ts
│   ├── useRealtime.ts
│   └── useAPI.ts
├── services/            # API clients
│   ├── api.ts           # Axios instance
│   ├── auth.service.ts
│   ├── reservations.service.ts
│   ├── rates.service.ts
│   └── ...
├── utils/               # Utility functions
│   ├── formatters.ts
│   ├── validators.ts
│   └── helpers.ts
├── types/               # TypeScript types
│   ├── models.ts
│   ├── api.ts
│   └── enums.ts
├── styles/              # Global styles
│   └── globals.css
└── App.tsx              # Main app component
```

**State Management Strategy:**
- **Local State:** Component-specific state (useState)
- **Global State:** PMSContext for app-wide data
- **Server State:** React Query for API data caching
- **Real-time State:** WebSocket context for live updates

### 4.2 Backend Architecture (NestJS)

```
src/
├── modules/
│   ├── auth/                    # Authentication module
│   │   ├── controllers/
│   │   │   └── auth.controller.ts
│   │   ├── services/
│   │   │   └── auth.service.ts
│   │   ├── guards/
│   │   │   ├── jwt-auth.guard.ts
│   │   │   └── roles.guard.ts
│   │   ├── strategies/
│   │   │   └── jwt.strategy.ts
│   │   ├── dto/
│   │   │   ├── login.dto.ts
│   │   │   └── register.dto.ts
│   │   └── auth.module.ts
│   │
│   ├── reservations/            # Reservations module
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── dto/
│   │   ├── entities/
│   │   └── reservations.module.ts
│   │
│   ├── rooms/                   # Rooms module
│   ├── guests/                  # Guests module
│   ├── rates/                   # Rates module
│   ├── housekeeping/            # Housekeeping module
│   ├── reports/                 # Reports module
│   ├── integrations/            # External integrations
│   │   ├── ota/
│   │   ├── channel-manager/
│   │   ├── rms/
│   │   └── payment/
│   ├── notifications/           # Email/SMS notifications
│   ├── analytics/               # Analytics & metrics
│   └── webhooks/                # Webhook handlers
│
├── common/                      # Shared code
│   ├── decorators/
│   ├── filters/
│   ├── interceptors/
│   ├── middleware/
│   └── pipes/
│
├── config/                      # Configuration
│   ├── database.config.ts
│   ├── redis.config.ts
│   └── app.config.ts
│
├── database/                    # Database files
│   ├── migrations/
│   ├── seeds/
│   └── entities/
│
├── gateways/                    # WebSocket gateways
│   └── realtime.gateway.ts
│
├── jobs/                        # Background jobs
│   ├── ota-sync.job.ts
│   ├── report-generation.job.ts
│   └── backup.job.ts
│
└── main.ts                      # Application entry point
```

**Key Patterns:**
- **Module-based architecture:** Each feature is a separate module
- **Dependency Injection:** NestJS built-in DI container
- **DTOs:** Data Transfer Objects for validation
- **Guards:** Authentication and authorization
- **Interceptors:** Request/response transformation
- **Pipes:** Input validation
- **Filters:** Exception handling

### 4.3 Database Architecture

**Multi-Tenancy Strategy:**
```
Approach: Shared Database, Shared Schema with Tenant ID

Pros:
✅ Cost-effective (single database)
✅ Easy maintenance and upgrades
✅ Efficient resource usage

Cons:
⚠️ Requires strict tenant isolation in queries
⚠️ Risk of data leakage if not implemented carefully

Implementation:
- Every table has a tenant_id (hotel_id) column
- All queries automatically filter by tenant_id
- Row-level security (RLS) in PostgreSQL
- Separate schemas for each tenant (alternative approach)
```

**Key Design Decisions:**
- ✅ Normalized schema (3NF) for data integrity
- ✅ Strategic denormalization for performance (e.g., cached totals)
- ✅ Soft deletes for important records
- ✅ Audit columns: created_at, updated_at, deleted_at, created_by, updated_by
- ✅ UUID for primary keys (better for distributed systems)
- ✅ Indexes on frequently queried columns
- ✅ Partitioning for large tables (audit_logs, reservations)

---

## 5. Real-Time Architecture (WebSocket)

### 5.1 WebSocket Implementation

```typescript
// Gateway: realtime.gateway.ts
@WebSocketGateway({
  cors: { origin: '*' },
  namespace: 'realtime'
})
export class RealtimeGateway {
  @WebSocketServer()
  server: Server;

  // Emit room status update to all clients in hotel
  emitRoomStatusUpdate(hotelId: string, roomData: any) {
    this.server.to(`hotel:${hotelId}`).emit('room:status', roomData);
  }

  // Emit dashboard metrics update
  emitDashboardUpdate(hotelId: string, metrics: any) {
    this.server.to(`hotel:${hotelId}`).emit('dashboard:update', metrics);
  }

  // Client joins hotel room on connect
  @SubscribeMessage('join:hotel')
  handleJoinHotel(client: Socket, hotelId: string) {
    client.join(`hotel:${hotelId}`);
  }
}
```

### 5.2 Events Emitted
- `room:status` - Room status changed (available, occupied, maintenance)
- `room:housekeeping` - Housekeeping status updated
- `dashboard:update` - Dashboard metrics changed
- `reservation:new` - New reservation created
- `reservation:updated` - Reservation modified
- `checkin:completed` - Guest checked in
- `checkout:completed` - Guest checked out
- `rate:updated` - Rates changed
- `notification:new` - New notification for user

### 5.3 Client-Side (React)

```typescript
// WebSocketContext.tsx
const socket = io('wss://api.aiyra.com/realtime', {
  auth: { token: jwtToken }
});

socket.on('room:status', (data) => {
  // Update room status in state
  updateRoomStatus(data);
});

socket.on('dashboard:update', (data) => {
  // Update dashboard metrics
  updateDashboardMetrics(data);
});
```

---

## 6. Scalability Strategy

### 6.1 Horizontal Scaling

```
Load Distribution:
┌──────────────┐
│ Load Balancer│
└──────┬───────┘
       │
   ┌───┴────┐
   │        │
┌──▼──┐  ┌──▼──┐  ┌─────┐
│ API │  │ API │  │ API │  ... (Auto-scale based on load)
│ Srv │  │ Srv │  │ Srv │
└──┬──┘  └──┬──┘  └──┬──┘
   │        │        │
   └────┬───┴────────┘
        │
   ┌────▼─────┐
   │PostgreSQL│
   │  (RDS)   │
   └──────────┘
```

**Auto-Scaling Rules:**
- Scale up: CPU > 70% for 5 minutes
- Scale down: CPU < 30% for 10 minutes
- Min instances: 2 (for high availability)
- Max instances: 10 (cost control)

### 6.2 Database Scaling

**Read Scaling:**
```
Write Operations → Primary DB
Read Operations → Read Replicas (3 replicas)

Query Routing:
- Transactional queries → Primary
- Analytics queries → Read Replica 1
- Reports queries → Read Replica 2
- Dashboard queries → Redis Cache + Read Replica 3
```

**Write Scaling:**
- Database sharding (future): Shard by hotel_id
- Connection pooling: 100 connections per instance
- Query optimization: Indexed columns, materialized views

### 6.3 Caching Strategy

```
Multi-Layer Caching:

1. Browser Cache (Client-side)
   - Static assets: 1 year
   - API responses: 5 minutes (with ETag)

2. CDN Cache (CloudFront)
   - Static assets: 1 year
   - API responses: Disabled (dynamic)

3. Application Cache (Redis)
   - Session data: 24 hours
   - Dashboard metrics: 1 minute
   - Room availability: 30 seconds
   - Rates data: 5 minutes
   - User profile: 1 hour

4. Database Cache (PostgreSQL)
   - Query result cache
   - Materialized views (refreshed every 15 minutes)
```

---

## 7. Deployment Architecture

### 7.1 AWS Deployment (Recommended)

```
┌─────────────────────────────────────────────────────────┐
│                     AWS CLOUD                            │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │           Route 53 (DNS)                          │  │
│  │           aiyra.com → CloudFront                  │  │
│  └──────────────────┬───────────────────────────────┘  │
│                     │                                    │
│  ┌──────────────────▼───────────────────────────────┐  │
│  │         CloudFront (CDN)                          │  │
│  │         - SSL/TLS Termination                     │  │
│  │         - DDoS Protection                         │  │
│  │         - Edge Caching                            │  │
│  └──────────┬───────────────────┬───────────────────┘  │
│             │                   │                        │
│  ┌──────────▼──────┐  ┌────────▼─────────────────────┐ │
│  │   S3 Bucket     │  │  Application Load Balancer   │ │
│  │   (Frontend)    │  │        (ALB)                 │ │
│  │                 │  │  - Health Checks             │ │
│  │  • React Build  │  │  - SSL Termination           │ │
│  │  • Static Files │  │  - Path Routing              │ │
│  └─────────────────┘  └────────┬─────────────────────┘ │
│                                 │                        │
│                      ┌──────────▼──────────┐            │
│                      │   ECS Cluster       │            │
│                      │   (Fargate)         │            │
│                      │                     │            │
│  ┌───────────────────┼─────────────────────┼──────────┐│
│  │  VPC (Private Subnet)                              ││
│  │                   │                     │          ││
│  │  ┌────────────────▼──┐  ┌──────────────▼────────┐ ││
│  │  │  API Service      │  │  WebSocket Service    │ ││
│  │  │  (ECS Task)       │  │  (ECS Task)           │ ││
│  │  │  • Auto-scaling   │  │  • Sticky Sessions    │ ││
│  │  │  • 2-10 instances │  │  • 2-5 instances      │ ││
│  │  └───────────────────┘  └───────────────────────┘ ││
│  │                                                    ││
│  │  ┌─────────────────────────────────────────────┐  ││
│  │  │  Background Jobs (ECS Task)                 │  ││
│  │  │  • OTA Sync Job                             │  ││
│  │  │  • Report Generation Job                    │  ││
│  │  │  • Backup Job                               │  ││
│  │  └─────────────────────────────────────────────┘  ││
│  └────────────────────────────────────────────────────┘│
│                                                          │
│  ┌─────────────────────────────────────────────────┐   │
│  │  Data Layer                                      │   │
│  │                                                  │   │
│  │  ┌────────────────────┐  ┌────────────────────┐│   │
│  │  │ RDS PostgreSQL     │  │ ElastiCache Redis  ││   │
│  │  │ • Multi-AZ         │  │ • Cluster Mode     ││   │
│  │  │ • Auto-backup      │  │ • 3 nodes          ││   │
│  │  │ • Read Replicas    │  │                    ││   │
│  │  └────────────────────┘  └────────────────────┘│   │
│  │                                                  │   │
│  │  ┌────────────────────┐  ┌────────────────────┐│   │
│  │  │  S3 Buckets        │  │  Secrets Manager   ││   │
│  │  │  • Backups         │  │  • DB Credentials  ││   │
│  │  │  • Documents       │  │  • API Keys        ││   │
│  │  │  • Images          │  │  • Certificates    ││   │
│  │  └────────────────────┘  └────────────────────┘│   │
│  └─────────────────────────────────────────────────┘   │
│                                                          │
│  ┌─────────────────────────────────────────────────┐   │
│  │  Monitoring & Logging                            │   │
│  │                                                  │   │
│  │  ┌──────────────┐  ┌──────────────┐  ┌────────┐│   │
│  │  │  CloudWatch  │  │   X-Ray      │  │ SNS    ││   │
│  │  │  (Logs/Met)  │  │  (Tracing)   │  │(Alerts)││   │
│  │  └──────────────┘  └──────────────┘  └────────┘│   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

### 7.2 Environment Setup

**Development Environment**
```
Local:
- Frontend: localhost:5173 (Vite dev server)
- Backend: localhost:3000 (NestJS)
- Database: localhost:5432 (PostgreSQL in Docker)
- Redis: localhost:6379 (Redis in Docker)
- Email: MailHog (local email testing)
```

**Staging Environment**
```
Cloud:
- URL: https://staging.aiyra.com
- Database: AWS RDS (smaller instance)
- Deployment: Auto-deploy on merge to 'staging' branch
- Purpose: QA testing, UAT, demo
```

**Production Environment**
```
Cloud:
- URL: https://app.aiyra.com
- Database: AWS RDS (production-grade, Multi-AZ)
- Deployment: Manual approval after staging tests pass
- Purpose: Live customer data
```

---

## 8. Security Architecture

### 8.1 Authentication Flow

```
┌─────────┐                ┌─────────┐                ┌──────────┐
│ Client  │                │   API   │                │  Auth    │
│         │                │ Gateway │                │  Service │
└────┬────┘                └────┬────┘                └────┬─────┘
     │                          │                          │
     │  POST /auth/login        │                          │
     │  {email, password}       │                          │
     ├─────────────────────────►│                          │
     │                          │  Validate & Auth         │
     │                          ├─────────────────────────►│
     │                          │                          │
     │                          │  {accessToken,           │
     │                          │   refreshToken}          │
     │                          │◄─────────────────────────┤
     │  {accessToken,           │                          │
     │   refreshToken}          │                          │
     │◄─────────────────────────┤                          │
     │                          │                          │
     │  GET /api/reservations   │                          │
     │  Header: Authorization   │                          │
     │  Bearer {accessToken}    │                          │
     ├─────────────────────────►│                          │
     │                          │  Verify JWT              │
     │                          ├─────────────────────────►│
     │                          │  {user, roles}           │
     │                          │◄─────────────────────────┤
     │                          │  Check Permissions       │
     │                          │  Execute Query           │
     │  {reservations[]}        │                          │
     │◄─────────────────────────┤                          │
     │                          │                          │
     │  (Token Expired)         │                          │
     │  POST /auth/refresh      │                          │
     │  {refreshToken}          │                          │
     ├─────────────────────────►│                          │
     │                          │  Validate Refresh Token  │
     │                          ├─────────────────────────►│
     │                          │  {newAccessToken}        │
     │                          │◄─────────────────────────┤
     │  {newAccessToken}        │                          │
     │◄─────────────────────────┤                          │
```

**Token Configuration:**
- Access Token: 15 minutes expiry, stored in memory
- Refresh Token: 7 days expiry, stored in httpOnly cookie
- JWT Algorithm: RS256 (asymmetric)

### 8.2 Security Layers

```
Layer 1: Network Security
  ✅ WAF (Web Application Firewall)
  ✅ DDoS Protection (AWS Shield)
  ✅ VPC with private subnets
  ✅ Security Groups (firewall rules)

Layer 2: Application Security
  ✅ Input validation (all inputs)
  ✅ Output encoding (prevent XSS)
  ✅ Parameterized queries (prevent SQL injection)
  ✅ CSRF tokens
  ✅ Rate limiting (100 req/min per IP)
  ✅ Content Security Policy headers

Layer 3: Authentication & Authorization
  ✅ JWT-based authentication
  ✅ Role-Based Access Control (RBAC)
  ✅ 2FA (optional/enforced per hotel)
  ✅ Password hashing (bcrypt, 12 rounds)
  ✅ Session management

Layer 4: Data Security
  ✅ Encryption at rest (AES-256)
  ✅ Encryption in transit (TLS 1.3)
  ✅ PII data masking in logs
  ✅ Database encryption
  ✅ Secrets management (AWS Secrets Manager)

Layer 5: Monitoring & Audit
  ✅ Audit logging (all actions)
  ✅ Security monitoring (Datadog/New Relic)
  ✅ Anomaly detection
  ✅ Vulnerability scanning (monthly)
  ✅ Penetration testing (quarterly)
```

---

## 9. Disaster Recovery & Business Continuity

### 9.1 Backup Strategy

```
Database Backups:
  • Automated daily backups (RDS)
  • Retention: 30 days
  • Point-in-time recovery: Last 7 days
  • Cross-region backup replication

Application Backups:
  • Infrastructure as Code (Terraform/CloudFormation)
  • Docker images stored in ECR
  • Configuration stored in Git

Data Backups:
  • S3 versioning enabled
  • S3 cross-region replication
  • Lifecycle policies for old data
```

### 9.2 Recovery Objectives

```
RTO (Recovery Time Objective): 4 hours
  - Time to restore full system functionality

RPO (Recovery Point Objective): 1 hour
  - Maximum acceptable data loss

Availability Target: 99.9%
  - Maximum downtime: 8.76 hours/year
  - Monthly downtime: 43.2 minutes
```

### 9.3 Failover Architecture

```
Primary Region: us-east-1
Backup Region: us-west-2

Failover Trigger:
  • Primary region unavailable for > 15 minutes
  • Manual failover by ops team

Failover Process:
  1. DNS switch (Route 53 health check)
  2. Promote read replica to master (us-west-2)
  3. Start application services in us-west-2
  4. Verify functionality
  5. Monitor and alert
```

---

## 10. Performance Optimization

### 10.1 Frontend Optimization

```
✅ Code Splitting
  - Lazy load routes
  - Lazy load heavy components
  - Dynamic imports

✅ Bundle Optimization
  - Tree shaking
  - Minification
  - Gzip compression
  - Brotli compression

✅ Asset Optimization
  - Image lazy loading
  - WebP format for images
  - SVG for icons
  - CDN for static assets

✅ Render Optimization
  - React.memo for expensive components
  - useMemo for expensive calculations
  - useCallback for event handlers
  - Virtual scrolling for long lists
```

### 10.2 Backend Optimization

```
✅ Database Optimization
  - Indexed columns
  - Query optimization
  - Connection pooling
  - Read replicas

✅ API Optimization
  - Response compression
  - Pagination (limit/offset)
  - Field selection (GraphQL-style)
  - Batch operations

✅ Caching
  - Redis for hot data
  - Application-level caching
  - Database query caching

✅ Async Processing
  - Background jobs for heavy tasks
  - Queue system (Bull + Redis)
  - Non-blocking I/O
```

---

## 11. Monitoring & Observability

### 11.1 Metrics to Track

```
Application Metrics:
  • Request rate (requests/second)
  • Error rate (errors/total requests)
  • Response time (p50, p95, p99)
  • Availability (uptime percentage)

Business Metrics:
  • Active users
  • Reservations created
  • Revenue tracked
  • OTA sync success rate

Infrastructure Metrics:
  • CPU usage
  • Memory usage
  • Disk I/O
  • Network throughput
  • Database connections

Custom Metrics:
  • Check-in duration (average)
  • Dashboard load time
  • Report generation time
  • WebSocket connection count
```

### 11.2 Alerting Rules

```
Critical Alerts (PagerDuty):
  • Error rate > 5% for 5 minutes
  • API response time p95 > 2 seconds for 5 minutes
  • Database CPU > 90% for 5 minutes
  • Disk usage > 85%
  • Service down for > 2 minutes

Warning Alerts (Email/Slack):
  • Error rate > 2% for 10 minutes
  • API response time p95 > 1 second
  • Database CPU > 70%
  • OTA sync failures > 3 in 1 hour
```

---

## 12. Technology Decision Rationale

### 12.1 Why React?
✅ Large ecosystem and community  
✅ Component reusability  
✅ Fast rendering with Virtual DOM  
✅ Strong TypeScript support  
✅ Rich library of UI components  
✅ Excellent developer experience  

### 12.2 Why NestJS (Backend)?
✅ TypeScript-first framework  
✅ Modular architecture (easy to scale)  
✅ Built-in dependency injection  
✅ Excellent documentation  
✅ Supports WebSockets out of the box  
✅ Enterprise-ready patterns  

### 12.3 Why PostgreSQL?
✅ ACID compliance (data integrity)  
✅ JSON support (flexible schemas)  
✅ Excellent performance  
✅ Strong community  
✅ Advanced features (partitioning, full-text search)  
✅ Mature ecosystem  

### 12.4 Why Redis?
✅ Blazing fast (in-memory)  
✅ Versatile (cache, queue, pub/sub)  
✅ Atomic operations  
✅ Persistence options  
✅ Cluster support  

### 12.5 Why AWS?
✅ Market leader (proven reliability)  
✅ Comprehensive service offering  
✅ Strong security and compliance  
✅ Global infrastructure  
✅ Excellent documentation  
✅ Cost-effective at scale  

---

## 13. Future Architecture Considerations

### 13.1 Microservices Migration (Phase 2)
When scaling beyond 100 properties, consider breaking into microservices:

```
Services to Extract:
  • Reservation Service
  • Rate Management Service
  • Integration Service (OTA/Channel Manager/RMS)
  • Notification Service
  • Analytics Service
  • Reporting Service

Benefits:
  ✅ Independent scaling
  ✅ Technology diversity
  ✅ Fault isolation
  ✅ Team autonomy

Challenges:
  ⚠️ Increased complexity
  ⚠️ Distributed transactions
  ⚠️ Service discovery
  ⚠️ API gateway management
```

### 13.2 Event-Driven Architecture
Introduce event bus for async communication:

```
Technology: Apache Kafka or AWS EventBridge

Events:
  • reservation.created
  • guest.checked_in
  • guest.checked_out
  • room.status_changed
  • rate.updated
  • payment.processed

Benefits:
  ✅ Loose coupling
  ✅ Event sourcing
  ✅ Audit trail
  ✅ Scalability
```

### 13.3 Machine Learning Integration
Add ML capabilities for:

```
Use Cases:
  • Dynamic pricing (revenue optimization)
  • Demand forecasting
  • Churn prediction
  • Personalized recommendations
  • Anomaly detection (fraud)

Technology:
  • Python (TensorFlow, PyTorch, scikit-learn)
  • MLflow (model management)
  • SageMaker (AWS)
```

---

## 14. Architecture Review Checklist

### 14.1 Pre-Production Review
- [ ] All services have health checks
- [ ] Auto-scaling configured
- [ ] Database backups automated
- [ ] Secrets stored securely
- [ ] SSL/TLS certificates valid
- [ ] Monitoring and alerting configured
- [ ] Load testing completed
- [ ] Security scan passed
- [ ] Disaster recovery tested
- [ ] Documentation up-to-date

### 14.2 Production Launch Checklist
- [ ] DNS configured correctly
- [ ] CDN configured
- [ ] Rate limiting enabled
- [ ] CORS configured properly
- [ ] API versioning in place
- [ ] Error tracking enabled (Sentry)
- [ ] Log aggregation configured
- [ ] Backup verification completed
- [ ] On-call rotation set up
- [ ] Runbook created

---

**Document Status:** ✅ Approved for Implementation  
**Next Review:** 2025-02-10  
**Architecture Owner:** CTO / Lead Architect
