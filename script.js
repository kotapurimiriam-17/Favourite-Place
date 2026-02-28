let favPlaceEl = document.getElementById("favPlace");
let lucknowE1 = document.getElementById("lucknow");
let agraEl = document.getElementById("agra");
let varanasiEl = document.getElementById("varanasi");
let submitBtnEl = document.getElementById("submitBtn");
let messageEl = document.getElementById("message");

favPlaceEl.addEventListener("submit", function(event) {
    event.preventDefault();
});

submitBtnEl.onclick = function() {
    if (lucknowE1.checked) {
        messageEl.textContent = "Your favorite place is:Lucknow";
    } else if (agraEl.checked) {
        messageEl.textContent = "Your favorite place is:Agra";
    } else if (varanasiEl.checked) {
        messageEl.textContent = "Your favorite place is:Varanasi";
    }
};