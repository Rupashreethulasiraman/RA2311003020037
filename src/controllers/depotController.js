const depotService = require('../services/depotService');

async function getDepots(req, res) {
    try {

        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ error: "Unauthorized: Missing or invalid Bearer token" });
        }
        const data = await depotService.fetchDepotData();

    
        res.status(200).json(data);

    } catch (error) {
        console.error("Depot Controller Error:", error.message);
        res.status(500).json({ error: "Internal Server Error" });
    }
}

module.exports = {
    getDepots
};