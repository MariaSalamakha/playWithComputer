const input = document.querySelector('#guess'); //access to input text
const button = document.querySelector('#btn'); //access to the button

const answer = Math.floor(Math.random()*20)+1;

input.addEventListener("keypress", function(e) {
    if(e.keyCode===13) {
        play();
    }
})

button.addEventListener("click", play)

function play () {
    const userNumber = document.querySelector("#guess").value;
   
    if (userNumber < 1 || userNumber > 20) {
        Swal.fire({
            icon: "error",
            title: "Ой!",
            text: "Введи число от 1 до 20!",
        });
    }
    else if (isNaN(userNumber)) {
        Swal.fire({
            icon: "error",
            title: "Ой!",
            text: "Нужно ввести число!",
        });
    }
    else {
        if(userNumber < answer) {
            Swal.fire("Введи число повыше, компьютер пока побеждает");
        }
        else if (userNumber > answer) {
            Swal.fire("Введи число пониже, компьютер пока побеждает");
        }
        else {
            Swal.fire({
                title: "Победа!!!",
                imageUrl: "Victory.jpeg",
                imageWidth: 600,
                imageHeight: 400,
                imageAlt: "Victory picture"
            });
        }
    }
}

gsap.to(".container", {opacity: 1, x: 200, duration: 3, delay: 0.9});
gsap.to(".animation", {x: 50, ease: "elastic", duration: 3, delay: 4})