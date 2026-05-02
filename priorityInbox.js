const axios = require('axios');

// Configuration
const API_URL = 'http://20.207.122.201/evaluation-service/notifications';
const AUTH_TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJudDQwNzNAc3JtaXN0LmVkdS5pbiIsImV4cCI6MTc3NzcwNjEwMiwiaWF0IjoxNzc3NzA1MjAyLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiY2M1MzEwNmMtZTUwNC00NjgyLWI0MDAtN2NhZTNmMzZiMmIzIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoicnVwYXNocmVlIG50Iiwic3ViIjoiYTY4NzRlMzItNDdkNC00YWFiLWIzMjctMDcwMWQ4MjRjMDJlIn0sImVtYWlsIjoibnQ0MDczQHNybWlzdC5lZHUuaW4iLCJuYW1lIjoicnVwYXNocmVlIG50Iiwicm9sbE5vIjoicmEyMzExMDAzMDIwMDM3IiwiYWNjZXNzQ29kZSI6IlFrYnB4SCIsImNsaWVudElEIjoiYTY4NzRlMzItNDdkNC00YWFiLWIzMjctMDcwMWQ4MjRjMDJlIiwiY2xpZW50U2VjcmV0IjoiWkt0U3pneXBHbkFqYWpNeSJ9.Ysser3r8jUYNrolLjI5aP7mujOYYzCbcVMrllkOOc8o'; // <-- PASTE YOUR REAL TOKEN HERE

const PRIORITY_WEIGHTS = {
    "Placement": 3,
    "Result": 2,
    "Event": 1
};

async function getPriorityInbox(n = 10) {
    try {
        console.log(`Fetching notifications...`);
        
        const response = await axios.get(API_URL, {
            headers: { Authorization: `Bearer ${AUTH_TOKEN}` }
        });

        const notifications = response.data.notifications || [];

        // Sort the notifications
        notifications.sort((a, b) => {
            const weightA = PRIORITY_WEIGHTS[a.Type] || 0;
            const weightB = PRIORITY_WEIGHTS[b.Type] || 0;

            // 1. Sort by Weight (Highest first)
            if (weightA !== weightB) {
                return weightB - weightA; 
            }

            // 2. If weights are equal, sort by Recency (Newest first)
            const timeA = new Date(a.Timestamp).getTime();
            const timeB = new Date(b.Timestamp).getTime();
            return timeB - timeA;
        });

        // Slice the top 'n'
        const topNotifications = notifications.slice(0, n);

        console.log(`\n--- TOP ${n} PRIORITY INBOX ---`);
        console.table(topNotifications.map(n => ({
            Type: n.Type,
            Message: n.Message,
            Timestamp: n.Timestamp
        })));

        return topNotifications;

    } catch (error) {
        console.error("Error fetching notifications:", error.message);
    }
}

// Execute the function
getPriorityInbox(10);