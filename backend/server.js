
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const Item = require("./models/Item");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Port
const PORT = process.env.PORT || 5001;


// ======================================
// HOME ROUTE
// ======================================

app.get("/", (req, res) => {
    res.send("Campus Lost & Found API is running!");
});


// ======================================
// 1. GET ALL ITEMS
// ======================================

app.get("/api/items", async (req, res) => {
    try {
        const items = await Item.find().sort({ date: -1 });

        res.status(200).json({
            success: true,
            items: items
        });

    } catch (error) {
        console.error("Fetch error:", error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});


// ======================================
// 2. ADD NEW ITEM
// ======================================

app.post("/api/items", async (req, res) => {
    try {
        const newItem = new Item({
            name: req.body.name,
            type: req.body.type,
            location: req.body.location,
            description: req.body.description
        });

        const savedItem = await newItem.save();

        res.status(201).json({
            success: true,
            message: "Item added successfully",
            item: savedItem
        });

    } catch (error) {
        console.error("Add item error:", error);

        res.status(400).json({
            success: false,
            message: error.message
        });
    }
});


// ======================================
// 3. DELETE ITEM
// ======================================

app.delete("/api/items/:id", async (req, res) => {
    try {
        console.log("Delete request received:", req.params.id);

        // Validate MongoDB ID
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid item ID"
            });
        }

        // Delete item from MongoDB
        const deletedItem = await Item.findByIdAndDelete(
            req.params.id
        );

        if (!deletedItem) {
            return res.status(404).json({
                success: false,
                message: "Item not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Item deleted successfully"
        });

    } catch (error) {
        console.error("Delete error:", error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});


// ======================================
// CONNECT MONGODB AND START SERVER
// ======================================

mongoose.connect(process.env.MONGO_URI)

    .then(() => {
        console.log("MongoDB connected successfully");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })

    .catch((error) => {
        console.error("MongoDB connection failed:", error.message);
    });
