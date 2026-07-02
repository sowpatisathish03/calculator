const display = document.getElementById("display");
const sound = document.getElementById("clickSound");

// Button click sound
function playSound() {
    sound.currentTime = 0;
    sound.play();
}

function appendValue(value) {
    playSound();
    display.value += value;
}

function clearDisplay() {
    playSound();
    display.value = "";
}

function deleteLast() {
    playSound();
    display.value = display.value.slice(0, -1);
}

function calculate() {
    playSound();
    try {
        display.value = eval(display.value);
    } catch {
        alert("Invalid Expression");
    }
}

/* 🌗 Theme Toggle */
const toggle = document.getElementById("themeToggle");

toggle.onclick = () => {
    document.body.classList.toggle("light");
    toggle.textContent = document.body.classList.contains("light") ? "☀️" : "🌙";
};

/* ⌨️ Keyboard Support */
document.addEventListener("keydown", (e) => {
    if (!isNaN(e.key) || "+-*/.".includes(e.key)) {
        appendValue(e.key);
    } else if (e.key === "Enter") {
        calculate();
    } else if (e.key === "Backspace") {
        deleteLast();
    } else if (e.key === "Escape") {
        clearDisplay();
    }
});