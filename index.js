// SOUND
function beep() {
    let snd = document.getElementById("beep");
    snd.currentTime = 0;
    snd.play();
}

// FAKE USER DATA
let balance = 5000;
let miniStatement = [
 "ATM Started",
 "Balance: 5000",
 "System Ready"
];

let selectedBank = "";

const banks = [
"Allahabad Bank","Andhra Bank","Axis Bank","Bank of Bahrain and Kuwait",
"Bank of Baroda - Corporate Banking","Bank of Baroda - Retail Banking",
"Bank of India","Bank of Maharashtra","Canara Bank","Central Bank of India",
"City Union Bank","Corporation Bank","Deutsche Bank","Development Credit Bank",
"Dhanlaxmi Bank","Federal Bank","ICICI Bank","IDBI Bank","Indian Bank",
"Indian Overseas Bank","IndusInd Bank","ING Vysya Bank","Jammu and Kashmir Bank",
"Karnataka Bank Ltd","Karur Vysya Bank","Kotak Bank","Laxmi Vilas Bank"
];

// LOAD BANK LIST
window.onload = () => {
    const box = document.getElementById("bank-list");
    banks.forEach(b => {
        let btn = document.createElement("button");
        btn.className = "bank-btn";
        btn.innerText = b;
        btn.onclick = () => showPinPage(b);
        box.appendChild(btn);
    });
};

// NAVIGATION
function show(screen) {
    document.querySelectorAll(".screen").forEach(s => s.classList.remove("visible"));
    document.getElementById(screen).classList.add("visible");
    beep();
}

function goToBankSelect() { show("bank-page"); }

function showPinPage(bank) {
    selectedBank = bank;
    document.getElementById("bankName").innerText = bank;
    show("pin-page");
}

// WRONG PIN ALSO ALLOWED
function goToMenu() {
    show("menu-page");
}

// MENU ACTIONS
function checkBalance() {
    show("output-page");
    document.getElementById("outputText").innerText = `Your Balance is: ₹${balance}`;
}

function withdrawMoney() {
    let amt = prompt("Enter amount to withdraw:");
    if (!amt || isNaN(amt) || amt <= 0) {
        alert("Invalid Amount — Still Processing...");
        miniStatement.push("Invalid withdrawal attempt");
        return;
    }

    if (amt > balance) {
        alert("Insufficient Balance — But system continues (as per requirement)");
        miniStatement.push(`Failed Withdraw: ₹${amt}`);
        return;
    }

    balance -= Number(amt);
    miniStatement.push(`Withdrawn: ₹${amt}`);
    alert("Withdraw Successful!");

    checkBalance();
}

function showMiniStatement() {
    show("output-page");
    document.getElementById("outputText").innerText =
        miniStatement.slice(-5).join("\n");
}

function backToMenu() { show("menu-page"); }
