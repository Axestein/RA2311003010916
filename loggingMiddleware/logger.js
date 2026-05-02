// const axios = require('axios');

// let AUTH_TOKEN = null;
// let TOKEN_EXPIRY = null;

// /**
//  * Get authorization token from test server
//  * @param {Object} credentials - Registration credentials
//  */
// async function getAuthToken(credentials) {
//     try {
//         const response = await axios.post(
//             'http://20.207.122.201/evaluation-service/auth',
//             credentials
//         );
        
//         AUTH_TOKEN = response.data.access_token;
//         TOKEN_EXPIRY = response.data.expires_in;
        
//         return AUTH_TOKEN;
//     } catch (error) {
//         console.error('Failed to get auth token:', error.message);
//         throw error;
//     }
// }

// /**
//  * Main logging function - makes API call to test server
//  * @param {string} stack - "backend" or "frontend"
//  * @param {string} level - "debug", "info", "warn", "error", "fatal"
//  * @param {string} package - package name based on constraints
//  * @param {string} message - descriptive log message
//  */
// async function Log(stack, level, package, message) {
//     const validStacks = ['backend', 'frontend'];
//     const validLevels = ['debug', 'info', 'warn', 'error', 'fatal'];
    
//     if (!validStacks.includes(stack)) {
//         throw new Error(`Invalid stack: ${stack}. Must be one of: ${validStacks.join(', ')}`);
//     }
//     if (!validLevels.includes(level)) {
//         throw new Error(`Invalid level: ${level}. Must be one of: ${validLevels.join(', ')}`);
//     }
    
//     const logPayload = {
//         stack: stack,
//         level: level,
//         package: package,
//         message: message
//     };
    
//     try {
//         if (!AUTH_TOKEN) {
//             console.warn('No auth token available. Log not sent.');
//             return { success: false, message: 'No auth token' };
//         }
        
//         const response = await axios.post(
//             'http://20.207.122.201/evaluation-service/logs',
//             logPayload,
//             {
//                 headers: {
//                     'Authorization': `Bearer ${AUTH_TOKEN}`,
//                     'Content-Type': 'application/json'
//                 }
//             }
//         );
        
//         console.log(`[${level.toUpperCase()}] [${stack}] [${package}] ${message}`);
//         return response.data;
        
//     } catch (error) {
//         console.error(`Logging failed: ${error.message}`);
//         return { success: false, error: error.message };
//     }
// }

// /**
//  * Register a new user with the test server
//  * @param {Object} userData - Registration data
//  */
// async function registerUser(userData) {
//     try {
//         const response = await axios.post(
//             'http://20.207.122.201/evaluation-service/register',
//             userData
//         );
        
//         console.log('Registration successful!');
//         console.log('Client ID:', response.data.clientID);
//         console.log('Client Secret:', response.data.clientSecret);
//         console.log('SAVE THESE CREDENTIALS - they cannot be retrieved again!');
        
//         return response.data;
//     } catch (error) {
//         console.error('Registration failed:', error.response?.data || error.message);
//         throw error;
//     }
// }

// module.exports = { Log, registerUser, getAuthToken };

const axios = require('axios');

let AUTH_TOKEN = null;
let TOKEN_EXPIRY = null;

// Add this function to set token from outside
function setAuthToken(token) {
    AUTH_TOKEN = token;
    console.log('Auth token set in logger');
}

async function getAuthToken(credentials) {
    try {
        const response = await axios.post(
            'http://20.207.122.201/evaluation-service/auth',
            credentials
        );
        
        AUTH_TOKEN = response.data.access_token;
        TOKEN_EXPIRY = response.data.expires_in;
        
        return AUTH_TOKEN;
    } catch (error) {
        console.error('Failed to get auth token:', error.message);
        throw error;
    }
}

async function Log(stack, level, package, message) {
    const validStacks = ['backend', 'frontend'];
    const validLevels = ['debug', 'info', 'warn', 'error', 'fatal'];
    
    if (!validStacks.includes(stack)) {
        console.error(`Invalid stack: ${stack}`);
        return { success: false, error: 'Invalid stack' };
    }
    if (!validLevels.includes(level)) {
        console.error(`Invalid level: ${level}`);
        return { success: false, error: 'Invalid level' };
    }
    
    const logPayload = {
        stack: stack,
        level: level,
        package: package,
        message: message
    };
    
    try {
        if (!AUTH_TOKEN) {
            console.log(`[LOCAL] [${level.toUpperCase()}] [${stack}] [${package}] ${message}`);
            return { success: false, message: 'No auth token' };
        }
        
        const response = await axios.post(
            'http://20.207.122.201/evaluation-service/logs',
            logPayload,
            {
                headers: {
                    'Authorization': `Bearer ${AUTH_TOKEN}`,
                    'Content-Type': 'application/json'
                }
            }
        );
        
        console.log(`[LOG SENT] [${level.toUpperCase()}] [${stack}] [${package}] ${message}`);
        return response.data;
        
    } catch (error) {
        console.log(`[LOCAL] [${level.toUpperCase()}] [${stack}] [${package}] ${message}`);
        return { success: false, error: error.message };
    }
}

async function registerUser(userData) {
    try {
        const response = await axios.post(
            'http://20.207.122.201/evaluation-service/register',
            userData
        );
        
        console.log('Registration successful!');
        console.log('Client ID:', response.data.clientID);
        console.log('Client Secret:', response.data.clientSecret);
        console.log('SAVE THESE CREDENTIALS - they cannot be retrieved again!');
        
        return response.data;
    } catch (error) {
        console.error('Registration failed:', error.response?.data || error.message);
        throw error;
    }
}

module.exports = { Log, registerUser, getAuthToken, setAuthToken };