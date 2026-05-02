const axios = require('axios');
const { v4: uuidv4 } = require('uuid');
const { getValidAuthToken } = require('./authService');

const BASE_URL = 'http://20.244.56.144/test/companies';
const productCache = new Map();

async function fetchProductsFromCompany(companyName, categoryName, minPrice, maxPrice, top) {
    const token = await getValidAuthToken();
    if (!token) {
        throw new Error("Authentication token is missing.");
    }

    const url = `${BASE_URL}/${companyName}/categories/${categoryName}/products?top=${top}&minPrice=${minPrice}&maxPrice=${maxPrice}`;
    
    try {
        const response = await axios.get(url, {
            headers: { Authorization: `Bearer ${token}` }
        });

        const products = response.data || [];
        const processedProducts = [];

        products.forEach(product => {
            const uniqueId = uuidv4();
            const enrichedProduct = {
                id: uniqueId,
                ...product
            };
            
            processedProducts.push(enrichedProduct);
        
            productCache.set(uniqueId, enrichedProduct);
        });

        return processedProducts;
    } catch (error) {
        console.error(`⚠️ Failed to fetch from ${companyName}:`, error.message);
        throw error;
    }
}

function getProductById(id) {
    return productCache.get(id);
}

module.exports = {
    fetchProductsFromCompany,
    getProductById
};