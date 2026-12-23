const express = require('express');
const app = express();

// Import route files
const productRoutes = require('./routes/productRoutes');

// Middleware to read JSON data

app.use(express.static('public'))
app.use(express.json());

// Connect routes
app.use('/api/products', productRoutes);


// Start server
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});