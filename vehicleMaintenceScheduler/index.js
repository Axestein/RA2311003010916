// const axios = require('axios');
// const { Log } = require('../loggingMiddleware/logger');

// const CREDENTIALS = {
//     email: "aa5527@srmist.edu.in",
//     name: "Aditya Kumar Singh",
//     rollNo: "RA2311003010916",
//     accessCode: "QkbpxH",
//     clientID: "fa90d20a-28a1-4e55-9b77-8a7dc36705ab",
//     clientSecret: "mFvWhEhhPdEMGSKU"
// };

// let AUTH_TOKEN = null;

// async function getAuthToken() {
//     await Log('backend', 'info', 'auth', 'Requesting auth token');
//     const response = await axios.post('http://20.207.122.201/evaluation-service/auth', CREDENTIALS);
//     AUTH_TOKEN = response.data.access_token;
//     await Log('backend', 'info', 'auth', 'Auth token obtained');
//     return AUTH_TOKEN;
// }

// async function fetchDepots() {
//     await Log('backend', 'info', 'service', 'Fetching depots');
//     const response = await axios.get('http://20.207.122.201/evaluation-service/depots', {
//         headers: { 'Authorization': `Bearer ${AUTH_TOKEN}` }
//     });
//     await Log('backend', 'info', 'service', `Fetched ${response.data.depots.length} depots`);
//     return response.data.depots;
// }

// async function fetchVehicles() {
//     await Log('backend', 'info', 'service', 'Fetching vehicles');
//     const response = await axios.get('http://20.207.122.201/evaluation-service/vehicles', {
//         headers: { 'Authorization': `Bearer ${AUTH_TOKEN}` }
//     });
//     await Log('backend', 'info', 'service', `Fetched ${response.data.vehicles.length} vehicles`);
//     return response.data.vehicles;
// }

// function knapsack(items, capacity) {
//     const n = items.length;
//     const dp = Array(n + 1).fill().map(() => Array(capacity + 1).fill(0));
    
//     for (let i = 1; i <= n; i++) {
//         const item = items[i - 1];
//         for (let w = 0; w <= capacity; w++) {
//             if (item.duration <= w) {
//                 dp[i][w] = Math.max(dp[i - 1][w], dp[i - 1][w - item.duration] + item.impact);
//             } else {
//                 dp[i][w] = dp[i - 1][w];
//             }
//         }
//     }
    
//     const selected = [];
//     let w = capacity;
//     for (let i = n; i > 0 && w > 0; i--) {
//         if (dp[i][w] !== dp[i - 1][w]) {
//             selected.push(items[i - 1]);
//             w -= items[i - 1].duration;
//         }
//     }
    
//     return {
//         maxImpact: dp[n][capacity],
//         selectedTasks: selected,
//         totalDuration: selected.reduce((sum, t) => sum + t.duration, 0)
//     };
// }

// async function processDepot(depot, vehicles) {
//     await Log('backend', 'info', 'service', `Processing depot ${depot.ID} with ${depot.MechanicHours} hours`);
    
//     const items = vehicles.map(v => ({
//         taskId: v.TaskID,
//         duration: v.Duration,
//         impact: v.Impact
//     }));
    
//     const result = knapsack(items, depot.MechanicHours);
    
//     await Log('backend', 'info', 'service', `Depot ${depot.ID} max impact: ${result.maxImpact}`);
    
//     return {
//         depotId: depot.ID,
//         mechanicHours: depot.MechanicHours,
//         maxImpact: result.maxImpact,
//         tasksScheduled: result.selectedTasks.length,
//         totalDuration: result.totalDuration,
//         selectedTasks: result.selectedTasks
//     };
// }

// async function main() {
//     try {
//         console.log('VEHICLE MAINTENANCE SCHEDULER\n');
        
//         await Log('backend', 'info', 'main', 'Scheduler started');
        
//         await getAuthToken();
//         const depots = await fetchDepots();
//         const vehicles = await fetchVehicles();
        
//         console.log(`Depots: ${depots.length}`);
//         console.log(`Vehicles: ${vehicles.length}\n`);
        
//         const results = [];
//         for (const depot of depots) {
//             const result = await processDepot(depot, vehicles);
//             results.push(result);
            
//             console.log(`Depot ${result.depotId}:`);
//             console.log(`  Budget: ${result.mechanicHours}h`);
//             console.log(`  Max Impact: ${result.maxImpact}`);
//             console.log(`  Tasks: ${result.tasksScheduled}`);
//             console.log(`  Duration: ${result.totalDuration}h\n`);
//         }
        
//         console.log('SUMMARY');
//         console.log(`Total Depots: ${results.length}`);
//         console.log(`Total Impact: ${results.reduce((sum, r) => sum + r.maxImpact, 0)}`);
//         console.log(`Total Tasks: ${results.reduce((sum, r) => sum + r.tasksScheduled, 0)}`);
        
//         await Log('backend', 'info', 'main', 'Scheduler completed');
        
//         return results;
//     } catch (error) {
//         await Log('backend', 'error', 'main', `Scheduler failed: ${error.message}`);
//         console.error('Error:', error.message);
//     }
// }

// if (require.main === module) {
//     main();
// }

// module.exports = { knapsack, processDepot, main };

const axios = require('axios');
const { Log, setAuthToken } = require('../loggingMiddleware/logger');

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
    const response = await axios.post('http://20.207.122.201/evaluation-service/auth', CREDENTIALS);
    AUTH_TOKEN = response.data.access_token;
    setAuthToken(AUTH_TOKEN);  // Set token in logger
    await Log('backend', 'info', 'auth', 'Auth token obtained');
    return AUTH_TOKEN;
}

async function fetchDepots() {
    await Log('backend', 'info', 'service', 'Fetching depots');
    const response = await axios.get('http://20.207.122.201/evaluation-service/depots', {
        headers: { 'Authorization': `Bearer ${AUTH_TOKEN}` }
    });
    await Log('backend', 'info', 'service', `Fetched ${response.data.depots.length} depots`);
    return response.data.depots;
}

async function fetchVehicles() {
    await Log('backend', 'info', 'service', 'Fetching vehicles');
    const response = await axios.get('http://20.207.122.201/evaluation-service/vehicles', {
        headers: { 'Authorization': `Bearer ${AUTH_TOKEN}` }
    });
    await Log('backend', 'info', 'service', `Fetched ${response.data.vehicles.length} vehicles`);
    return response.data.vehicles;
}

function knapsack(items, capacity) {
    const n = items.length;
    const dp = Array(n + 1).fill().map(() => Array(capacity + 1).fill(0));
    
    for (let i = 1; i <= n; i++) {
        const item = items[i - 1];
        for (let w = 0; w <= capacity; w++) {
            if (item.duration <= w) {
                dp[i][w] = Math.max(dp[i - 1][w], dp[i - 1][w - item.duration] + item.impact);
            } else {
                dp[i][w] = dp[i - 1][w];
            }
        }
    }
    
    const selected = [];
    let w = capacity;
    for (let i = n; i > 0 && w > 0; i--) {
        if (dp[i][w] !== dp[i - 1][w]) {
            selected.push(items[i - 1]);
            w -= items[i - 1].duration;
        }
    }
    
    return {
        maxImpact: dp[n][capacity],
        selectedTasks: selected,
        totalDuration: selected.reduce((sum, t) => sum + t.duration, 0)
    };
}

async function main() {
    try {
        console.log('VEHICLE MAINTENANCE SCHEDULER\n');
        
        await Log('backend', 'info', 'main', 'Scheduler started');
        await getAuthToken();
        
        const depots = await fetchDepots();
        const vehicles = await fetchVehicles();
        
        console.log(`Depots: ${depots.length}`);
        console.log(`Vehicles: ${vehicles.length}\n`);
        
        const results = [];
        for (const depot of depots) {
            const items = vehicles.map(v => ({
                taskId: v.TaskID,
                duration: v.Duration,
                impact: v.Impact
            }));
            
            const result = knapsack(items, depot.MechanicHours);
            results.push(result);
            
            console.log(`Depot ${depot.ID}:`);
            console.log(`  Budget: ${depot.MechanicHours} hours`);
            console.log(`  Max Impact: ${result.maxImpact}`);
            console.log(`  Tasks Scheduled: ${result.selectedTasks.length}`);
            console.log(`  Total Duration: ${result.totalDuration} hours\n`);
        }
        
        console.log('SUMMARY');
        console.log(`Total Depots: ${depots.length}`);
        console.log(`Total Impact: ${results.reduce((sum, r) => sum + r.maxImpact, 0)}`);
        console.log(`Total Tasks: ${results.reduce((sum, r) => sum + r.selectedTasks.length, 0)}`);
        
        await Log('backend', 'info', 'main', 'Scheduler completed');
        
    } catch (error) {
        await Log('backend', 'error', 'main', `Scheduler failed: ${error.message}`);
        console.error('Error:', error.message);
    }
}

main();