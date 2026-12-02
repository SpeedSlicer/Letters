var spread = 100;
var maxRot = 20;

var letters = document.querySelectorAll(".letter");
letters.forEach(x => {
    x.style.setProperty("--x-pos", `${Math.round(Math.random() * (spread - (-1 * spread)) - spread)}%`);
    x.style.setProperty("--y-pos", `${Math.round(Math.random() * (spread - (-1 * spread)) - spread)}%`);
    x.style.setProperty("--rotation", `${Math.round(Math.random() * (maxRot - (-1 * maxRot)) - maxRot)}deg`);
    x.addEventListener("click", () => {
        letters.forEach(x => {x.removeAttribute("chosen")});
        x.setAttribute("chosen", "chosen");
    });
});