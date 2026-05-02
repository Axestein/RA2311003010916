const express = require('express');
const axios = require('axios');

const app = express();
const PORT = 3000;

const CREDENTIALS = {
    email: "aa5527@srmist.edu.in",
    name: "Aditya Kumar Singh",
    rollNo: "RA2311003010916",
    accessCode: "QkbpxH",
    clientID: "fa90d20a-28a1-4e55-9b77-8a7dc36705ab",
    clientSecret: "mFvWhEhhPdEMGSKU"
};

let AUTH_TOKEN = null;

async function getAuthToken() {
    try {
        const response = await axios.post('http://20.207.122.201/evaluation-service/auth', CREDENTIALS);
        AUTH_TOKEN = response.data.access_token;
        console.log('Auth token obtained');
        return AUTH_TOKEN;
    } catch (error) {
        console.error('Failed to get auth token:', error.message);
        return null;
    }
}

app.use(express.json());

app.get('/', (req, res) => {
    res.json({ message: 'Notification API Server Running', endpoints: ['GET /api/notifications/top/:n'] });
});

app.get('/api/notifications/top/:n', async (req, res) => {
    try {
        const n = parseInt(req.params.n);
        
        if (!AUTH_TOKEN) {
            await getAuthToken();
        }
        
        const response = await axios.get('http://20.207.122.201/evaluation-service/notifications', {
            headers: { 'Authorization': `Bearer ${AUTH_TOKEN}` }
        });
        
        const notifications = response.data.notifications;
        
        const typeWeight = { 'Placement': 3, 'Result': 2, 'Event': 1 };
        
        const scored = notifications.map(notif => {
            const weight = typeWeight[notif.Type] || 1;
            const timestamp = new Date(notif.Timestamp);
            const now = new Date();
            const daysDiff = (now - timestamp) / (1000 * 60 * 60 * 24);
            const recencyWeight = Math.max(0, 1 - (daysDiff / 7));
            const priorityScore = (weight * 10) + (recencyWeight * 5);
            return { ...notif, priorityScore };
        });
        
        scored.sort((a, b) => b.priorityScore - a.priorityScore);
        const topN = scored.slice(0, n);
        
        res.json({
            success: true,
            count: topN.length,
            notifications: topN
        });
    } catch (error) {
        console.error('Error:', error.message);
        res.status(500).json({ success: false, error: error.message });
    }
});

app.listen(PORT, async () => {
    await getAuthToken();
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`Test URL: http://localhost:${PORT}/api/notifications/top/5`);
});