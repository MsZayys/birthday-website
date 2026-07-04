const correctPin = "1430";

let enteredPin = "";
const buttons = document.querySelectorAll("button");

buttons.forEach(button => {
    button.addEventListener("click", () => {

        const number = button.getAttribute("data-number");
        const action = button.getAttribute("data-action");

     
       if (number) {
    enteredPin = enteredPin + number;
    updateDots();
    console.log(enteredPin);
}
        
     if (action === "delete") {
    enteredPin = enteredPin.slice(0, -1);
    updateDots();
    console.log(enteredPin);
}

    });
});
const dot1 = document.getElementById("dot1");
const dot2 = document.getElementById("dot2");
const dot3 = document.getElementById("dot3");
const dot4 = document.getElementById("dot4");

function updateDots() {

    let dots = [dot1, dot2, dot3, dot4];

    dots.forEach((dot, index) => {
        if (enteredPin[index]) {
            dot.style.background = "purple";
        } else {
            dot.style.background = "transparent";
        }
    });

}
const checkBtn = document.querySelector('[data-action="check"]');

checkBtn.addEventListener("click", () => {

    if (enteredPin === correctPin) {
        // ✅ Sahi password
        window.location.href = "birthday.html";
    } 
    else {
        // ❌ Galat password
        enteredPin = "";
        updateDots();

        document.body.classList.add("shake");

        setTimeout(() => {
            document.body.classList.remove("shake");
        }, 500);
    }

});
