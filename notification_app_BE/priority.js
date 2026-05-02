const axios = require('axios');

const CREDENTIALS = {
    email: "aa5527@srmist.edu.in",
    name: "Aditya Kumar Singh",
    rollNo: "RA2311003010916",
    accessCode: "QkbpxH",
    clientID: "fa90d20a-28a1-4e55-9b77-8a7dc36705ab",
    clientSecret: "mFvWhEhhPdEMGSKU"
};

async function getTopNotifications(n = 10) {
    const authRes = await axios.post('http://20.207.122.201/evaluation-service/auth', CREDENTIALS);
    const token = authRes.data.access_token;
    
    const notifRes = await axios.get('http://20.207.122.201/evaluation-service/notifications', {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    
    const notifications = notifRes.data.notifications;
    
    const typeWeight = { 'Placement': 3, 'Result': 2, 'Event': 1 };
    
    const scored = notifications.map(notif => {
        const weight = typeWeight[notif.Type] || 1;
        const timestamp = new Date(notif.Timestamp);
        const now = new Date();
        const daysDiff = (now - timestamp) / (1000 * 60 * 60 * 24);
        const recencyWeight = Math.max(0, 1 - (daysDiff / 7));
        const priorityScore = (weight * 10) + (recencyWeight * 5);
        return { ...notif, priorityScore: Math.round(priorityScore * 100) / 100 };
    });
    
    scored.sort((a, b) => b.priorityScore - a.priorityScore);
    
    return scored.slice(0, n);
}

async function main() {
    console.log('\n=== TOP 10 PRIORITY NOTIFICATIONS ===\n');
    
    const top10 = await getTopNotifications(10);
    
    top10.forEach((notif, idx) => {
        console.log(`${idx + 1}. [${notif.Type}] ${notif.Message}`);
        console.log(`   Score: ${notif.priorityScore} | Time: ${notif.Timestamp}\n`);
    });
}

if (require.main === module) {
    main().catch(console.error);
}

module.exports = { getTopNotifications };