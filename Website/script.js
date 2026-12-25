const treeDropZone = document.getElementById("treeDropZone");
const treeDecorations = document.getElementById("treeDecorations");

const decorationCount = document.getElementById("decorationCount");

const saveBtn = document.getElementById("saveBtn");
const resetBtn = document.getElementById("resetBtn");
const toast = document.getElementById("toast");

const colors = {
    red: "#bd484b",
    blue: "#638da8",
    gold: "#d9ad52",
    green: "#438467"
};

let selectedOrnament = null;
let decorations = [];


function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2000);
}

document.querySelectorAll(".ornament-card").forEach(card => {

    card.addEventListener("dragstart", event => {

        selectedOrnament = card.dataset.type;

        event.dataTransfer.setData(
            "text/plain",
            selectedOrnament
        );

    });

});

treeDropZone.addEventListener("dragover", event => {
    event.preventDefault();
});

treeDropZone.addEventListener("drop", event => {

    event.preventDefault();

    const type = event.dataTransfer.getData("text/plain");

    if (!colors[type]) return;

    const rect = treeDropZone.getBoundingClientRect();

    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    if (x < 8 || x > 92 || y < 8 || y > 88) {
        return;
    }

    decorations.push({
        type: type,
        x: x,
        y: y
    });

    renderDecorations();

});

function renderDecorations() {

    treeDecorations.innerHTML = "";

    decorations.forEach((decoration, index) => {

        const ornament = document.createElement("div");

        ornament.className = "placed-ornament";

        ornament.style.left = decoration.x + "%";
        ornament.style.top = decoration.y + "%";

        ornament.style.setProperty(
            "--color",
            colors[decoration.type]
        );

        ornament.title = "Double-click to remove";

        ornament.addEventListener("dblclick", () => {

            decorations.splice(index, 1);

            renderDecorations();

        });

        treeDecorations.appendChild(ornament);

    });

    decorationCount.textContent = decorations.length;

}

saveBtn.addEventListener("click", () => {

    localStorage.setItem(
        "christmasTree",
        JSON.stringify(decorations)
    );

    showToast("Your Christmas tree has been saved! ✨");

});

resetBtn.addEventListener("click", () => {

    decorations = [];

    renderDecorations();

    localStorage.removeItem("christmasTree");

    showToast("Your tree has been cleared.");

});

function loadTree() {

    const savedTree = localStorage.getItem("christmasTree");

    if (savedTree) {

        try {
            decorations = JSON.parse(savedTree);

            if (!Array.isArray(decorations)) {
                decorations = [];
            }
        }
        catch {
            decorations = [];
        }

    }
    renderDecorations();
}

loadTree();