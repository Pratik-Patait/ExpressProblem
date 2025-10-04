const express = require("express");
const {
  getProducts,
  postProduct,
  deleteProduct,
} = require("../../controller/Products");

const router = express.Router();
//SHOW ALL PRODUCTS
router.get("/", getProducts);

//ADD PRODUCTS
router.post("/", postProduct);

//DELETE PRODUCT
router.delete("/:id", deleteProduct);

module.exports = router;
