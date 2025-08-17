let hoursInput = document.getElementById("hoursInput");
let minutesInput = document.getElementById("minutesInput");
let errorMsg = document.getElementById("errorMsg");
let time = document.getElementById("timeInSeconds");
let convertBtn = document.getElementById("convertBtn");

function timeChange() {
    let hoursEl = hoursInput.value.trim();
    let minutesEl = minutesInput.value.trim();

    if (hoursEl === "" || minutesEl === "") {
        errorMsg.textContent = "Please enter both hours and minutes.";
        time.textContent = "";
        return;
    }

    if (isNaN(hoursEl) || isNaN(minutesEl)) {
        errorMsg.textContent = "Please enter valid numbers.";
        time.textContent = "";
        return;
    }

    let hours = parseInt(hoursEl) * 3600;
    let minutes = parseInt(minutesEl) * 60;
    let total = hours + minutes;

    time.textContent = `Time in seconds: ${total}`;
    errorMsg.textContent = ""; 
}

convertBtn.addEventListener("click", timeChange);
