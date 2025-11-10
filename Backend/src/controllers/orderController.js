const  Cart = require("../models/cartModel");
const  Order = require("../models/orderModel");
const sendNotification = require("../config/notification");

const checkout = async (req, res) => {
    try {
        const { userId, shippingAddress, paymentMethod, transactionId } = req.body;

        if (!["Wallet", "PhonePe", "Paytm", "GooglePay","upi", "Razorpay"].includes(paymentMethod)) {
            return res.status(400).json({ success: false, message: "Invalid payment method" });
        }

        if (!transactionId) {
            return res.status(400).json({ success: false, message: "Transaction ID is required" });
        }

        const cart = await Cart.findOne({ user: userId }).populate("items.product");
        if (!cart || cart.items.length === 0) {
            return res.status(400).json({ success: false, message: "Cart is empty" });
        }

        const totalPrice = cart.items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

        const order = new Order({
            user: userId,
            items: cart.items,
            totalPrice,
            shippingAddress,
            paymentMethod,
            transactionId,
            paymentStatus: "Paid",
            orderStatus: "Pending"
        });

        await order.save();
        await Cart.deleteOne({ user: userId });

        res.status(201).json({ success: true, message: "Order placed successfully", order });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

const updateOrderStatus = async (req, res) => {
    try {
        const { orderId, status } = req.body;

        if (!["Pending", "Shipped", "Delivered", "Cancelled"].includes(status)) {
            return res.status(400).json({ success: false, message: "Invalid status" });
        }

        const order = await Order.findById(orderId).populate("user", "email");
        if (!order) {
            return res.status(404).json({ success: false, message: "Order not found" });
        }

        order.orderStatus = status;
        await order.save();

        sendNotification(order.user.email, `Your order status has been updated to ${status}`);

        res.status(200).json({ success: true, message: "Order status updated", order });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

const trackOrder = async (req, res) => {
    try {
        const { orderId } = req.params;

        const order = await Order.findById(orderId).populate("items.product");
        if (!order) {
            return res.status(404).json({ success: false, message: "Order not found" });
        }

        res.status(200).json({
            success: true,
            orderStatus: order.orderStatus,
            paymentStatus: order.paymentStatus,
            estimatedDelivery: order.orderStatus === "Shipped" ? "3-5 Business Days" : "TBD",
            transactionId: order.transactionId,
            order
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find().populate("user", "email").populate("items.product");
        res.status(200).json({ success: true, orders });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

const getOrderDetails = async (req, res) => {
    try {
        const { orderId } = req.params;
        const order = await Order.findById(orderId).populate("user", "email").populate("items.product");

        if (!order) {
            return res.status(404).json({ success: false, message: "Order not found" });
        }

        res.status(200).json({ success: true, order });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};



module.exports = { checkout, updateOrderStatus, trackOrder, getAllOrders, getOrderDetails };