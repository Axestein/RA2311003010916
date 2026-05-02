const CREDENTIALS = {
    email: "aa5527@srmist.edu.in",
    name: "Aditya Kumar Singh",
    rollNo: "RA2311003010916",
    accessCode: "QkbpxH",
    clientID: "fa90d20a-28a1-4e55-9b77-8a7dc36705ab",
    clientSecret: "mFvWhEhhPdEMGSKU"
};

const { getAuthToken, Log } = require('./logger');
const axios = require('axios');

let authToken = null;
async function setupLogger() {
    authToken = await getAuthToken(CREDENTIALS);
    
    const loggerModule = require('./logger');
    const originalAxios = require('axios');
    
    loggerModule.AUTH_TOKEN = authToken;
    
    return authToken;
}

async function testAllLogLevels() {
    console.log('=== Testing Logging Middleware ===\n');
    
    await Log('backend', 'info', 'config', 'Application configuration loaded successfully');
    await Log('backend', 'debug', 'utils', 'Parsing request body: { userId: 123 }');
    await Log('backend', 'warn', 'controller', 'Rate limit approaching threshold: 85%');
    await Log('backend', 'error', 'handler', 'Received string, expected boolean for field "isActive"');
    await Log('backend', 'fatal', 'db', 'Critical database connection failure - unable to establish pool');
    
    await Log('backend', 'info', 'service', 'Processing vehicle maintenance request #12345');
    await Log('backend', 'warn', 'repository', 'Query took 2.3 seconds, consider optimization');
    
    await Log('backend', 'info', 'auth', 'User authentication successful');
    await Log('backend', 'error', 'auth', 'Invalid token format received');
    
    await Log('backend', 'debug', 'middleware', 'Request ID: req_12345 - processing started');
    await Log('backend', 'info', 'route', 'GET /api/vehicles - 200 OK');
    
    console.log('\n=== Test Complete ===');
    console.log('Check the test server to verify logs were received');
}

async function main() {
    try {
        await setupLogger();
        await testAllLogLevels();
    } catch (error) {
        console.error('Test failed:', error.message);
    }
}

main();