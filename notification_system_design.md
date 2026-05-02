# Stage 1
**Core Actions:**
1. Fetch all notifications for a user.
2. Mark a notification as read.
3. Mark all notifications as read.

**REST API Design:**
*   **Endpoint:** `GET /api/v1/notifications`
    *   **Headers:** `Authorization: Bearer <token>`
    *   **Response (200 OK):**
        ```json
        {
          "data": [
            { "id": "uuid", "message": "Result declared", "type": "Result", "isRead": false, "timestamp": "2026-04-22T10:00:00Z" }
          ]
        }
        ```
*   **Endpoint:** `PATCH /api/v1/notifications/:id/read`
    *   **Headers:** `Authorization: Bearer <token>`
    *   **Response (200 OK):** `{ "success": true }`

**Real-Time Mechanism:**
For real-time delivery, I recommend using **WebSockets** (or Server-Sent Events if it is strictly one-way server-to-client). When a new notification is generated, the server pushes the JSON payload directly to the connected client socket, avoiding the need for the client to constantly poll the API.

---

# Stage 2
**Database Choice:** PostgreSQL (Relational)
*   **Why:** Notification data is highly structured, and we need strict ACID compliance for read/unread states to ensure users don't see duplicate alerts.
*   **DB Schema:**
    `Notifications (id UUID PRIMARY KEY, student_id INT, message TEXT, notification_type VARCHAR, is_read BOOLEAN, created_at TIMESTAMP)`
*   **Scaling Problems:** As data grows into the millions, index sizes grow, making inserts slower. Queries fetching unread notifications will degrade.
*   **Solutions:** 
    1. Implement table partitioning (e.g., partition by `created_at` month).
    2. Archive historical/read notifications older than 30 days into cold storage (like Amazon S3 or a cheaper NoSQL store).

---

# Stage 3
**Query Analysis:**
The query is slow because filtering by `studentID`, `isRead`, and sorting by `createdAt` likely requires a full table scan if proper composite indexes are missing. 

**Advice on Indexing Every Column:**
Adding an index to *every* column is terrible advice. While it might speed up reads, it severely degrades write performance (inserts/updates) because the database has to update every single index whenever a new notification is added. It also drastically increases storage costs.

**Optimization:**
Create a composite index tailored to this specific query: `CREATE INDEX idx_student_unread ON notifications (studentID, isRead, createdAt DESC);`

**SQL Query for Placement in last 7 days:**
```sql
SELECT * FROM notifications 
WHERE notification_type = 'Placement' 
AND created_at >= NOW() - INTERVAL '7 days';
'''
# Stage 4
**The Problem:** Fetching notifications on every page load creates a massive, unnecessary load on the database, especially if the data hasn't changed.

**Solutions & Tradeoffs:**
1.  **Caching Layer (Redis):** Cache the unread notification count and the top 10 recent notifications in Redis. 
    *   *Tradeoff:* High read performance, but adds system complexity and requires cache invalidation logic when a new notification arrives.
2.  **WebSockets / Push Model:** Instead of the client asking for data (pull), the server pushes data only when an event happens.
    *   *Tradeoff:* Drastically reduces DB load, but maintaining thousands of persistent, concurrent WebSocket connections requires significant server memory and load balancing.

---

# Stage 5
**Shortcomings of Current Implementation:**
1.  **Synchronous & Blocking:** The loop processes one student at a time. If the API takes 1 second per email, 50,000 students will take ~14 hours to process.
2.  **No Fault Tolerance:** If `send_email` fails at student 200, the script crashes, and the remaining 49,800 students get nothing.
3.  **Tight Coupling:** DB operations and email operations should not block each other.

**Redesign Strategy:**
Saving to the DB and sending the email should **not** happen synchronously together. The system should save the notification to the DB first, and then publish an event to an asynchronous Message Queue (like RabbitMQ or AWS SQS). Background workers will consume the queue and send the emails, automatically retrying if one fails.

**Revised Pseudocode:**
```text
function notify_all(student_ids: array, message: string):
    # 1. Bulk insert to DB for speed
    bulk_insert_to_db(student_ids, message)
    
    # 2. Push to real-time app sockets 
    broadcast_to_active_sockets(message)

    # 3. Queue emails asynchronously 
    for student_id in student_ids:
        message_queue.enqueue(task="send_email", payload={student_id, message})
# Stage 6
**Approach:**
To implement the Priority Inbox, I created a Node.js script that fetches the notifications from the provided evaluation API using an authenticated Bearer token. 

The sorting logic works in a two-tier system:
1. **Weight:** I assigned numerical weights to the notification types using a dictionary (`Placement: 3`, `Result: 2`, `Event: 1`). The array is sorted by these weights in descending order so Placements always appear first.
2. **Recency:** If two notifications have the exact same weight (e.g., both are Placements), the `sort()` function falls back to comparing their parsed `Timestamp` values, pushing the most recent dates to the top.

Finally, the script slices the top `n` results from the sorted array and outputs them into a clean, readable table format in the console.