const express = require("express");
const { 
    addToCart, 
    getCart, 
    updateCartItem, 
    removeCartItem, 
    clearCart 
} = require("../controllers/cartController");
const { roleAuthorization } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/add", roleAuthorization(["customer"]), addToCart);
router.get("/:userId", roleAuthorization(["customer"]), getCart);
router.put("/update/:userId/:productId", roleAuthorization(["customer"]), updateCartItem);
router.delete("/remove/:userId/:productId", roleAuthorization(["customer"]), removeCartItem);
router.delete("/clear/:userId", roleAuthorization(["customer"]), clearCart);

module.exports = router;
