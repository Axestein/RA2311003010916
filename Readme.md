# Vehicle Maintenance Scheduler & Notification System

## Setup

```bash
npm install axios
Run Vehicle Scheduler
bash
cd vehicleMaintenceScheduler
node index.js
Run Priority Notifications
bash
cd notification_app_be
node priority.js
Run Notification API Server
bash
cd notification_app_be
node server.js
# Then visit http://localhost:3000/api/notifications/top/10
Results
Depot 2 (135 hours)
Max Impact: 203

Tasks: 29

Hours used: 135

Depot 3 (188 hours)
Max Impact: 222

Tasks: 37

Hours used: 185

Total Impact: 425

Screenshots
[Screenshot 1: Vehicle scheduler output]
[Screenshot 2: Top 10 priority notifications]
[Screenshot 3: API response]

Tech Stack
Node.js

Express

Axios

Dynamic Programming (0/1 Knapsack)