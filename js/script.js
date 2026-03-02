const roles = ["Data Analyst", "Python Developer"];

let index = 0;
const textElement = document.getElementById("changing-text");

function changeText() {
    textElement.textContent = roles[index];
    index++;

    if (index === roles.length) {
        index = 0;
    }
}

setInterval(changeText, 2000); // 2 seconds me change hoga

// page load hote hi first text show ho
changeText();

const form = document.getElementById("contactForm");
const statusMsg = document.getElementById("statusMsg");

form.addEventListener("submit", function(e){
    e.preventDefault(); // prevent page reload

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if(!name || !email || !message){
        statusMsg.style.color = "red";
        statusMsg.textContent = "Please fill all fields!";
        return;
    }

    if(!email.includes("@")){
        statusMsg.style.color = "red";
        statusMsg.textContent = "Please enter a valid email!";
        return;
    }

    // If validation passes, submit form via JS
    form.submit();
});