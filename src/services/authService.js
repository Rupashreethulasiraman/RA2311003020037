const axios = require('axios');

let currentToken = null;
let tokenExpiryTime = null;

async function getValidAuthToken() {
    if (process.env.MANUAL_TOKEN) {
        console.log("Using manual token from .env file to bypass server outage...");
        return process.env.MANUAL_TOKEN;
    }

    if (currentToken && tokenExpiryTime && Date.now() < tokenExpiryTime - 10000) {
        return currentToken;
    }

    console.log("Fetching new Auth Token from Affordmed server...");
    try {
        const response = await axios.post('http://20.244.56.144/test/auth', {
            companyName: "Affordmed",
            clientID: process.env.CLIENT_ID,
            clientSecret: process.env.CLIENT_SECRET,
            ownerName: "Rupashree NT",
            ownerEmail: "nt4073@srmist.edu.in",
            rollNo: "RA2311003020037"
        });

        currentToken = response.data.access_token;
        tokenExpiryTime = response.data.expires_in * 1000; 
        return currentToken;
        
    } catch (error) {
        console.error("❌ Failed to fetch Auth Token:", error.message);
        throw new Error("Authentication with Affordmed Test Server failed.");
    }
}

module.exports = { getValidAuthToken };