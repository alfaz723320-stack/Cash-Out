let balance = 25000;

let login = document.getElementById("login");
let dash = document.getElementById("dash");
let loginErr = document.getElementById("loginErr");
let phone = document.getElementById("phone");
let pin = document.getElementById("pin");
let bal = document.getElementById("bal");

// লগইন: PIN-এ ৪টা সংখ্যা লিখলেই চেক হবে
pin.addEventListener("input", function () {
  if (pin.value.length < 4) return;

  if (phone.value !== "00000") {
    loginErr.textContent = "Number vul";
    loginErr.classList.add("on");
  } else if (pin.value !== "1234") {
    loginErr.textContent = "PIN vul";
    loginErr.classList.add("on");
  } else {
    login.classList.remove("on");
    dash.classList.add("on");
  }
});

// Cash Out বাটনে চাপলে প্যানেল খুলবে
let openBtn = document.querySelector("[data-open]");
openBtn.addEventListener("click", function () {
  document.getElementById("cash").classList.add("on");
});

// Continue বাটন
let goBtn = document.querySelector("[data-go]");
goBtn.addEventListener("click", function () {
  let amount = Number(document.getElementById("cAmt").value);
  let alertBox = document.querySelector("#cash .alert");
  let okBox = document.querySelector("#cash .ok");

  alertBox.classList.remove("on");
  okBox.classList.remove("on");

  if (amount <= 0) {
    alertBox.textContent = "Amount vul";
    alertBox.classList.add("on");
  } else if (amount > balance) {
    alertBox.textContent = "Balance nai";
    alertBox.classList.add("on");
  } else {
    balance = balance - amount;
    bal.textContent = balance;
    okBox.textContent = "Done";
    okBox.classList.add("on");
  }
});