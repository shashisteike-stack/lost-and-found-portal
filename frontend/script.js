
// ======================================
// CAMPUS LOST & FOUND PORTAL
// Frontend JavaScript
// ======================================

// Backend API URL
const API_URL = "http://localhost:5001/api/items";

// Get HTML elements
const itemsContainer = document.getElementById("itemsContainer");
const itemForm = document.getElementById("itemForm");
const searchInput = document.getElementById("searchInput");

// Store all items
let items = [];


// ======================================
// 1. DISPLAY ALL ITEMS
// ======================================

function displayItems(data) {
    itemsContainer.innerHTML = "";

    if (data.length === 0) {
        itemsContainer.textContent = "No items found.";
        return;
    }

    data.forEach(item => {

        // Create item card
        const card = document.createElement("div");
        card.className = "item-card";

        // Item name
        const name = document.createElement("h3");
        name.textContent = item.name;

        // Item type
        const type = document.createElement("span");
        type.className = "item-type";
        type.textContent = item.type;

        // Item location
        const location = document.createElement("p");
        location.textContent = "Location: " + item.location;

        // Item description
        const description = document.createElement("p");
        description.textContent = item.description || "No description available.";

        // Delete button
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete Item";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            deleteItem(item._id);
        });

        // Add elements to card
        card.appendChild(name);
        card.appendChild(type);
        card.appendChild(location);
        card.appendChild(description);
        card.appendChild(deleteButton);

        // Add card to page
        itemsContainer.appendChild(card);
    });
}


// ======================================
// 2. LOAD ITEMS FROM DATABASE
// ======================================

async function loadItems() {

    try {
        const response = await fetch(API_URL);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Failed to load items.");
        }

        items = data.items || [];

        // Display all items
        displayItems(items);

    } catch (error) {
        console.error("Loading error:", error);

        itemsContainer.textContent =
            "Cannot load items. Please start the backend server.";
    }
}


// ======================================
// 3. ADD NEW ITEM
// ======================================

itemForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    // Get form values
    const newItem = {
        name: document.getElementById("itemName").value.trim(),

        type: document.getElementById("itemType").value,

        location: document.getElementById("itemLocation").value.trim(),

        description: document.getElementById("itemDescription").value.trim()
    };

    try {

        const response = await fetch(API_URL, {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(newItem)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Submission failed.");
        }

        alert("Item reported successfully!");

        // Clear form
        itemForm.reset();

        // Reload items
        await loadItems();

    } catch (error) {

        console.error("Add item error:", error);

        alert("Unable to add item: " + error.message);
    }
});


// ======================================
// 4. DELETE ITEM
// ======================================

async function deleteItem(id) {

    // Ask for confirmation
    const confirmDelete = confirm(
        "Are you sure you want to delete this item?"
    );

    if (!confirmDelete) {
        return;
    }

    try {

        const response = await fetch(`${API_URL}/${encodeURIComponent(id)}`, {
            method: "DELETE"
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Delete failed.");
        }

        alert("Item deleted successfully!");

        // Reload items after deletion
        await loadItems();

    } catch (error) {

        console.error("Delete error:", error);

        alert("Unable to delete item: " + error.message);
    }
}


// ======================================
// 5. SEARCH ITEMS
// ======================================

function searchItems() {

    const query = searchInput.value.toLowerCase().trim();

    const filteredItems = items.filter(item => {

        return (
            item.name.toLowerCase().includes(query) ||

            item.location.toLowerCase().includes(query) ||

            item.type.toLowerCase().includes(query)
        );
    });

    displayItems(filteredItems);
}


// Search automatically while typing
searchInput.addEventListener("input", searchItems);


// ======================================
// 6. LOAD ITEMS WHEN PAGE OPENS
// ======================================

loadItems();
