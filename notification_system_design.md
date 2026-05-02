
```markdown
# Notification System Design

## Stage 1 - API Endpoints

GET /api/notifications/top/:n - Get top N priority notifications

Response:
{
  "success": true,
  "count": 10,
  "notifications": [...]
}

## Stage 2 - Database

PostgreSQL

Table: notifications
- id (UUID)
- student_id (bigint)
- type (enum: Placement, Result, Event)
- message (text)
- is_read (boolean)
- created_at (timestamp)

## Stage 3 - Query Optimization

Original: SELECT * WHERE studentID=1042 AND isRead=false ORDER BY createdAt DESC

Problem: No composite index

Fix: CREATE INDEX idx_student_read_date ON notifications(student_id, is_read, created_at DESC)

## Stage 4 - Performance

- Redis cache for unread counts
- Pagination (limit 20)
- Read replicas for scaling

## Stage 5 - Reliable Notifications

Problems: No retry, synchronous, no transaction

Solution: Save to DB first, then async queue with exponential backoff retry

## Stage 6 - Priority Inbox

Formula: (Type Weight × 10) + (Recency × 5)

Weights: Placement=3, Result=2, Event=1

Maintain top 10 using min-heap. O(log n) per insertion.