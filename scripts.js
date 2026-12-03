var spread = 70;
var maxRot = 70;
var currentZIndex = 69;
var letters = document.querySelectorAll(".letter");
var currentlySelectedLetter = "";
var table = document.getElementById("table");
var writing = document.getElementById("letter-container");
var cover = document.getElementById("cover");

letters.forEach(x => {
    x.style.setProperty("--x-pos", `${Math.round(Math.random() * (spread - 0))}%`);
    x.style.setProperty("--y-pos", `${Math.round(Math.random() * (spread - 0))}%`);
    x.style.setProperty("--rotation", `${Math.round(Math.random() * (maxRot - (-1 * maxRot)) - maxRot)}deg`)
    x.addEventListener("click", (e) => {
        e.stopPropagation();
        selectLetter(x.id, x);
    });
    for (child of x.children) {
        child.addEventListener("click", (e) => {
            e.stopPropagation();
            openLetter(x.id);
        });
    }
});

table.addEventListener("click", x => {
    deselectLetters();
    closeLetters();
});

function deselectLetters() {
    if (currentlySelectedLetter != "") {
        var oldLetter = document.getElementById(currentlySelectedLetter);
        oldLetter.style.setProperty("--x-pos", `${Math.round(Math.random() * (spread - 0))}%`);
        oldLetter.style.setProperty("--y-pos", `${Math.round(Math.random() * (spread - 0))}%`);
        oldLetter.style.setProperty("--rotation", `${Math.round(Math.random() * (maxRot - (-1 * maxRot)) - maxRot)}deg`)
        currentZIndex++;
        oldLetter.style.zIndex = currentZIndex;
    }
    currentlySelectedLetter = "";
    letters.forEach(x => { x.removeAttribute("chosen") });
}

function selectLetter(letter, letterElement) {
    deselectLetters();
    letterElement.setAttribute("chosen", "chosen");
    letterElement.style.zIndex = currentZIndex + 1;
    currentlySelectedLetter = letter;
}
var letterTitle = document.getElementById("letter-title");
var letterSubtitle = document.getElementById("letter-subtitle");
var letterSubstance = document.getElementById("letter-substance");


function openLetter(letter) {
    if (letter == currentlySelectedLetter) {
        writing.removeAttribute("closed");
        loadLetterContents(letter);
    }
}

function closeLetters() {
    writing.setAttribute("closed", "closed");
    letterTitle.innerHTML="Loading...";
    letterSubtitle.innerHTML="If you see this for more than a couple of seconds, something has went wrong!"
    letterSubstance.innerHTML="Loading...";
}

async function loadLetterContents(letter) {
    const requestURL = `letters/${letter}.json`;
    const request = new Request(requestURL);

    const response = await fetch(request);
    const letterJSONConfig = await response.json();
    letterTitle.innerHTML = letterJSONConfig.title;
    letterSubtitle.innerHTML = letterJSONConfig.subtitle;
    letterSubstance.innerHTML = letterJSONConfig.content;
}

function start() {
    cover.removeAttribute("enabled");
}