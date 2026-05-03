// --- App Management ---
function openApp(id) {
    const app = document.getElementById(id);
    if (app) {
        app.classList.remove("hidden");
        // Bring to front when opened
        focusApp(app);
    }
}

function closeApp(id) {
    document.getElementById(id).classList.add("hidden");
}

// --- Window Dragging Logic ---
let win = null;
let offsetX = 0;
let offsetY = 0;

function dragStart(e, id) {
    win = document.getElementById(id);
    focusApp(win); // Bring dragged window to front
    
    // Calculate offset from mouse to window corner
    offsetX = e.clientX - win.offsetLeft;
    offsetY = e.clientY - win.offsetTop;
    
    document.onmousemove = drag;
    document.onmouseup = stopDrag;
    
    // Prevent text highlighting while dragging
    e.preventDefault(); 
}

function drag(e) {
    if (!win) return;
    win.style.left = (e.clientX - offsetX) + "px";
    win.style.top = (e.clientY - offsetY) + "px";
}

function stopDrag() {
    win = null;
    document.onmousemove = null;
    document.onmouseup = null;
}

function focusApp(el) {
    // Basic way to make sure the active window is on top
    document.querySelectorAll('.window').forEach(w => w.style.zIndex = "1");
    el.style.zIndex = "10";
}

// --- Timer Logic ---
let seconds = 0;
let timerInterval = null;

function startTimer() {
    if (timerInterval) return;
    timerInterval = setInterval(() => {
        seconds++;
        let m = Math.floor(seconds / 60);
        let s = seconds % 60;
        document.getElementById("time").innerText = 
            `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    }, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
}

function resetTimer() {
    stopTimer();
    seconds = 0;
    document.getElementById("time").innerText = "00:00";
}

// --- Task & Note Logic ---
function addTask() {
    const input = document.getElementById("taskInput");
    const text = input.value.trim();
    if (text === "") return;

    const li = document.createElement("li");
    li.innerText = text;
    // Toggle completion on click
    li.onclick = () => {
        li.style.textDecoration = li.style.textDecoration === "line-through" ? "none" : "line-through";
    };
    
    document.getElementById("taskList").appendChild(li);
    input.value = "";
}

function saveNotes() {
    localStorage.setItem("notes", document.getElementById("noteArea").value);
}

function clearNotes() {
    document.getElementById("noteArea").value = "";
    localStorage.removeItem("notes");
}

// --- System Services ---
function toggleTheme() {
    document.getElementById("desktop").classList.toggle("light");
}

// Clock
setInterval(() => {
    const clockEl = document.getElementById("clock");
    if(clockEl) clockEl.innerText = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
}, 1000);

// Initial Load
window.onload = () => {
    const noteArea = document.getElementById("noteArea");
    if(noteArea) noteArea.value = localStorage.getItem("notes") || "";
};
