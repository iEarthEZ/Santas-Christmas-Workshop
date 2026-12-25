const treeDropZone = document.getElementById("treeDropZone");
const treeDecorations = document.getElementById("treeDecorations");
const decorationCount = document.getElementById("decorationCount");
const saveBtn = document.getElementById("saveBtn");
const resetBtn = document.getElementById("resetBtn");
const toast = document.getElementById("toast");

const types = ["red", "blue", "gold", "green"];

const ornamentImages = {
    red: "assets/images/ornament-red.png",
    blue: "assets/images/ornament-blue.png",
    gold: "assets/images/ornament-gold.png",
    green: "assets/images/ornament-green.png"
};

const storageKey = "evergreenWorkshopState";

let ownedCounts = {
    red: 0,
    blue: 0,
    gold: 0,
    green: 0
};

let decorations = [];

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2000);
}

function loadSavedData() {
    try {
        const saved = JSON.parse(localStorage.getItem(storageKey) || "null");

        if (!saved) return;

        types.forEach(type => {
            const count = Number(saved.ownedCounts?.[type]);
            ownedCounts[type] = Number.isFinite(count) ? Math.max(0, Math.floor(count)) : 0;
        });

        if (Array.isArray(saved.decorations)) {
            decorations = saved.decorations.filter(item =>
                types.includes(item.type) &&
                Number.isFinite(Number(item.x)) &&
                Number.isFinite(Number(item.y)) &&
                Number(item.x) >= 0 &&
                Number(item.x) <= 100 &&
                Number(item.y) >= 0 &&
                Number(item.y) <= 100
            );
        }
    } catch (error) {
        console.error("Could not load saved tree:", error);
    }
}

function receiveUnityInventory() {
    const params = new URLSearchParams(window.location.search);
    const hasInventory = types.some(type => params.has(type));

    if (!hasInventory) return;

    types.forEach(type => {
        const value = Number.parseInt(params.get(type) || "0", 10);
        ownedCounts[type] = Number.isFinite(value) ? Math.max(0, Math.min(value, 999)) : 0;
    });

    saveData();

    window.history.replaceState({}, document.title, window.location.pathname + window.location.hash);

    showToast("Your Unity collection has arrived!");
}

function getAvailableCount(type) {
    const placed = decorations.filter(item => item.type === type).length;
    return Math.max(0, ownedCounts[type] - placed);
}

function renderInventory() {
    document.querySelectorAll(".ornament-card").forEach(card => {
        const type = card.dataset.type;
        const available = getAvailableCount(type);

        card.draggable = available > 0;
        card.classList.toggle("locked", available === 0);

        let stock = card.querySelector(".stock-count");

        if (!stock) {
            stock = document.createElement("small");
            stock.className = "stock-count";
            card.appendChild(stock);
        }

        stock.textContent = available + " available";
    });
}

document.querySelectorAll(".ornament-card").forEach(card => {
    card.addEventListener("dragstart", event => {
        const type = card.dataset.type;

        if (getAvailableCount(type) <= 0) {
            event.preventDefault();
            return;
        }

        event.dataTransfer.setData("text/plain", type);
    });
});

treeDropZone.addEventListener("dragover", event => {
    event.preventDefault();
});

treeDropZone.addEventListener("drop", event => {
    event.preventDefault();

    const type = event.dataTransfer.getData("text/plain");

    if (!types.includes(type)) return;

    if (getAvailableCount(type) <= 0) {
        showToast("You don't have this ornament!");
        return;
    }

    const rect = treeDropZone.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    if (x < 8 || x > 92 || y < 8 || y > 88) return;

    decorations.push({
        type,
        x,
        y
    });

    renderAll();
    saveData();
});

function renderDecorations() {
    treeDecorations.innerHTML = "";

    decorations.forEach((decoration, index) => {
        const ornament = document.createElement("img");

        ornament.className = "placed-ornament";
        ornament.src = ornamentImages[decoration.type];
        ornament.alt = decoration.type + " ornament";
        ornament.draggable = false;
        ornament.style.left = decoration.x + "%";
        ornament.style.top = decoration.y + "%";
        ornament.title = "Double-click to remove";

        ornament.addEventListener("dblclick", () => {
            decorations.splice(index, 1);
            renderAll();
            saveData();
        });

        treeDecorations.appendChild(ornament);
    });

    decorationCount.textContent = decorations.length;
}

function renderAll() {
    renderDecorations();
    renderInventory();
}

function saveData() {
    localStorage.setItem(storageKey, JSON.stringify({
        ownedCounts,
        decorations
    }));
}

saveBtn.addEventListener("click", () => {
    saveData();
    showToast("Your tree has been saved!");
});

resetBtn.addEventListener("click", () => {
    decorations = [];
    renderAll();
    saveData();
    showToast("Tree cleared! Your ornaments are safe.");
});

loadSavedData();
receiveUnityInventory();
renderAll();
