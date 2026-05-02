require('dotenv').config();
const express = require('express');
const productRoutes = require('./routes/productRoutes');
const { getValidAuthToken } = require('./services/authService');
const app = express();
const PORT = process.env.PORT || 3000;
const vehicleRoutes = require('./routes/vehicleRoutes');
const depotRoutes = require('./routes/depotRoutes');
app.use(express.json());
app.get('/health', (req, res) => {
    res.status(200).json({ status: "Affordmed Aggregator Server is Running!" });
});
app.use('/', productRoutes);

app.listen(PORT, () => {
    console.log(`🚀 Server is up and running on http://localhost:${PORT}`);
});
app.listen(PORT, async () => {
    console.log(`🚀 Server is up and running on http://localhost:${PORT}`);
    try {
        await getValidAuthToken();
    } catch (error) {
        console.log("⚠️ WARNING: Affordmed server is currently rejecting connections.");
        console.log("⚠️ The app is still running. It will try to fetch the token again when you make your first product request.");
    }
});
app.use('/', depotRoutes);
app.use('/', vehicleRoutes);