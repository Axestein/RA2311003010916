const { registerUser, getAuthToken, Log } = require('./logger');

const registrationData = {
    email: "aa5527@srmist.edu.in", 
    name: "Aditya Kumar Singh",  
    mobileNo: "8652884230", 
    githubUsername: "Axestein",  
    rollNo: "RA2311003010916", 
    accessCode: "QkbpxH" 
};

async function main() {
    try {
        console.log('=== Registration Process ===');
        console.log('Registering with test server...');
        
        const registration = await registerUser(registrationData);
        
        console.log('\n=== SAVE THESE CREDENTIALS ===');
        console.log(`Client ID: ${registration.clientID}`);
        console.log(`Client Secret: ${registration.clientSecret}`);
        console.log('===============================\n');
        
        const authData = {
            email: registrationData.email,
            name: registrationData.name,
            rollNo: registrationData.rollNo,
            accessCode: registrationData.accessCode,
            clientID: registration.clientID,
            clientSecret: registration.clientSecret
        };
        
        console.log('Getting auth token...');
        const token = await getAuthToken(authData);
        console.log('Auth token obtained successfully!');
        
        console.log('\nTesting logging middleware...');
        
        const axios = require('axios');
        
        console.log('\n=== Registration Complete ===');
        console.log('You can now use the Log function throughout your application.');
        console.log('Example usage:');
        console.log('await Log("backend", "info", "utils", "Application started successfully");');
        
    } catch (error) {
        console.error('Registration process failed:', error.message);
    }
}

if (require.main === module) {
    main();
}

module.exports = { registrationData };