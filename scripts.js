var spread = 100;
var maxRot = 20;

var letters = document.querySelectorAll(".letter");
var currentlySelectedLetter = "";
var table = document.getElementById("table");
letters.forEach(x => {
    x.style.setProperty("--x-pos", `${Math.round(Math.random() * (spread - (-1 * spread)) - spread)}%`);
    x.style.setProperty("--y-pos", `${Math.round(Math.random() * (spread - (-1 * spread)) - spread)}%`);
    x.style.setProperty("--rotation", `${Math.round(Math.random() * (maxRot - (-1 * maxRot)) - maxRot)}deg`);
    x.addEventListener("click", (e) => {
        e.stopPropagation();
        selectLetter(x.id, x);
    });
    x.addEventListener("hover", (e) => {
        e.stopPropagation();
    } )
});

table.addEventListener("click", x => {
    deselectLetters();
});


function deselectLetters() {
    currentlySelectedLetter = "";
    letters.forEach(x => {x.removeAttribute("chosen")});
}

function selectLetter(letter, letterElement) {
    deselectLetters();
    letterElement.setAttribute("chosen", "chosen");
    currentlySelectedLetter = letter;
}
