const express = require("express");
const { 
    
    checkout, 
    updateOrderStatus, 
    trackOrder, 
    getAllOrders, 
    getOrderDetails 
} = require("../controllers/orderController");
const { roleAuthorization } = require("../middleware/authMiddleware");

const router = express.Router();


router.post("/checkout", roleAuthorization(["customer"]), checkout);
router.put("/update/:orderId", roleAuthorization(["admin"]), updateOrderStatus);
router.get("/track/:orderId", roleAuthorization(["customer"]), trackOrder);
router.get("/all", roleAuthorization(["admin"]), getAllOrders);
router.get("/:orderId", roleAuthorization(["customer", "admin", "seller"]), getOrderDetails);
router.get("/user/:userId/orders", roleAuthorization(["customer"]), getAllOrders);

module.exports = router;
