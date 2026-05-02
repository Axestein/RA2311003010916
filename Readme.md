# Vehicle Maintenance Scheduler 

## Setup

```bash
npm install axios
```

---

## Run the Apps

### 1. Vehicle Scheduler

```bash
cd vehicleMaintenceScheduler
node index.js
```

### 2. Priority Notifications

```bash
cd notification_app_be
node priority.js
```

### 3. Notification API Server

```bash
cd notification_app_be
node server.js
```

Open in browser:

```
http://localhost:3000/api/notifications/top/10
```

---

## Results

**Depot 2**

* Tasks: 29
* Hours Used: 135
* Max Impact: 203

**Depot 3**

* Tasks: 37
* Hours Used: 185
* Max Impact: 222

**Total Impact:** 425

---

## Screenshots

### Vehicle Scheduler Output

![Vehicle Scheduler](https://github.com/user-attachments/assets/3948cf67-e0b1-44b7-8315-79fb4b7bf81f)

### Top 10 Priority Notifications

![Notifications 1](https://github.com/user-attachments/assets/2b40cc65-cf53-44e2-b676-a14981a97433)
![Notifications 2](https://github.com/user-attachments/assets/d33dec47-1b6d-4c25-ab4f-fd809c3c83cd)

### crediantials
<img width="1304" height="488" alt="image" src="https://github.com/user-attachments/assets/8d33d1be-d4f8-4b78-8cd8-89129e51037e" />

---

## Tech Stack

* Node.js
* Express
* Axios
* Dynamic Programming (0/1 Knapsack)
