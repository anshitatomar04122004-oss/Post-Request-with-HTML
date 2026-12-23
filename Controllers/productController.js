const path = require('path');


const getAllProducts = (req, res) => {
    res.sendFile(path.join(__dirname, "..", "view", "product.html"));
}



// POST a new product
const addProduct = (req, res) => {
    //res.send('Adding a new product');
    const data = req.body;
    console.log(data);
    res.json({value:data.productName});

}


// Export the controller functions
module.exports = {
    getAllProducts,
    addProduct
};