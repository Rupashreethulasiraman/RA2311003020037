const apiService = require('../services/affordmedApiService');

async function getProducts(req, res) {
    try {
        
        const { companyName, categoryName } = req.params;
        const top = parseInt(req.query.top) || 10;
        const minPrice = parseInt(req.query.minPrice) || 1;
        const maxPrice = parseInt(req.query.maxPrice) || 100000;
        const sortBy = req.query.sort; 
        const order = req.query.order || 'asc'; 
        const page = parseInt(req.query.page) || 1;

        let products = await apiService.fetchProductsFromCompany(companyName, categoryName, minPrice, maxPrice, top);

        if (sortBy) {
            products.sort((a, b) => {
                if (order === 'asc') {
                    return a[sortBy] > b[sortBy] ? 1 : -1;
                } else {
                    return a[sortBy] < b[sortBy] ? 1 : -1;
                }
            });
        }

        const pageSize = 10;
        const startIndex = (page - 1) * pageSize;
        const endIndex = startIndex + pageSize;
        
        const paginatedProducts = products.slice(startIndex, endIndex);

        res.status(200).json(paginatedProducts);

    } catch (error) {
        console.error("Controller Error:", error.message);
        res.status(500).json({ error: "Failed to fetch products." });
    }
}

async function getProductDetails(req, res) {
    const { productId } = req.params;
    const product = apiService.getProductById(productId);

    if (!product) {
        return res.status(404).json({ error: "Product not found." });
    }

    res.status(200).json(product);
}

module.exports = {
    getProducts,
    getProductDetails
};