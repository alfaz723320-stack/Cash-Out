let secretNumber = null;
let playerName = "";

const screen1 = document.getElementById("screen1");
const screen2 = document.getElementById("screen2");
const screen3 = document.getElementById("screen3");

function show(screen) {
    [screen1, screen2, screen3].forEach(s => s.classList.add("hidden"));
    screen.classList.remove("hidden");
}

// 👁 বাটনে ক্লিক করলে নম্বর দেখা / লুকানো
document.getElementById("toggleBtn").addEventListener("click", () => {
    const input = document.getElementById("secret");
    input.type = input.type === "password" ? "number" : "password";
});

// Player 1: নম্বর সেট
document.getElementById("playBtn").addEventListener("click", () => {
    const value = document.getElementById("secret").value;
    const error = document.getElementById("error1");

    if (value === "") {
        error.style.display = "block";
        return;
    }
    secretNumber = Number(value);
    error.style.display = "none";
    show(screen2);
});

// Starting page: Player 2 এর নাম
document.getElementById("startBtn").addEventListener("click", () => {
    const name = document.getElementById("p2name").value.trim();
    const error = document.getElementById("error2");

    if (name === "") {
        error.style.display = "block";
        return;
    }
    playerName = name;
    error.style.display = "none";
    show(screen3);
});

// Player 2: guess
document.getElementById("guessBtn").addEventListener("click", () => {
    const guessInput = document.getElementById("guess");
    const history = document.getElementById("history");
    const msg = document.getElementById("msg");
    const guess = guessInput.value;

    msg.classList.remove("success");

    if (guess === "") {
        msg.textContent = "Please give a number";
        msg.style.display = "block";
        return;
    }

    const card = document.createElement("div");
    card.className = "guess-card";
    card.textContent = guess;

    if (Number(guess) === secretNumber) {
        card.classList.add("correct");
        msg.textContent = "Correct! " + playerName + " won 🎉";
        msg.classList.add("success");
        msg.style.display = "block";
    } else {
        msg.style.display = "none";
    }

    // নতুন কার্ড সবার উপরে যোগ হবে
    history.prepend(card);

    guessInput.value = "";
    guessInput.focus();
});