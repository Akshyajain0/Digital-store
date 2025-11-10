const express = require("express");
const { 
    getAllUsers, 
    approveSeller, 
    rejectSeller, 
    getAllSellers, 
} = require("../controllers/AdminController/AdminController");

const { roleAuthorization } = require("../middleware/authMiddleware");

const { 
    getSliders, 
    addSlider, 
    deleteSlider 
} = require("../controllers/AdminController/sliderController");

const router = express.Router();

router.get("/users", roleAuthorization(["admin"]), getAllUsers);
router.get("/sellers", roleAuthorization(["admin"]), getAllSellers);
router.put("/approve-seller/:id", roleAuthorization(["admin"]), approveSeller);
router.delete("/reject-seller/:id", roleAuthorization(["admin"]), rejectSeller);

router.get("/sliders",  getSliders);
router.post("/sliders", roleAuthorization(["admin"]), addSlider);
router.delete("/sliders/:id", roleAuthorization(["admin"]), deleteSlider);


// Payment Settlement (Payouts)
router.get("/payouts", roleAuthorization(["admin"]), (req, res) => {
    try {
        // Dummy payout data
        const payouts = [
            { id: 1, amount: 1000, status: "Paid", date: "2025-08-18" },
            { id: 2, amount: 500, status: "Pending", date: "2025-08-17" },
            { id: 3, amount: 750, status: "Paid", date: "2025-08-16" }
        ];
        res.json({ payouts });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error while fetching payouts" });
    }
});

module.exports = router;
