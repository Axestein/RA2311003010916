#  Notification System Design

## API Endpoint

```http
GET /api/notifications/top/:n
```

**Response**

```json
{
  "success": true,
  "count": 10,
  "notifications": [...]
}
```

---

## Database Design

**Database:** PostgreSQL

**Table:** `notifications`

* `id` (UUID)
* `student_id` (bigint)
* `type` (enum: Placement, Result, Event)
* `message` (text)
* `is_read` (boolean)
* `created_at` (timestamp)

---

## Query Optimization

**Problem Query**

```sql
SELECT * 
FROM notifications 
WHERE student_id = 1042 
  AND is_read = false 
ORDER BY created_at DESC;
```

**Fix (Composite Index)**

```sql
CREATE INDEX idx_student_read_date 
ON notifications(student_id, is_read, created_at DESC);
```

---

## Performance Improvements

* Redis caching for unread counts
* Pagination (`limit 20`)
* Read replicas for scaling

---

## Reliable Notifications

**Issues**

* No retry mechanism
* Synchronous processing
* No transaction safety

**Solution**

* Save to DB first
* Use async queue
* Add exponential backoff retries

---

## Priority Inbox

**Scoring Formula**

```
(Type Weight × 10) + (Recency × 5)
```

**Weights**

* Placement = 3
* Result = 2
* Event = 1

**Implementation**

* Maintain Top N using **Min-Heap**
* Time Complexity: `O(log n)` per insertion
