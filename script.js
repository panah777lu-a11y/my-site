const envelope = document.getElementById("envelope");
const welcomeScreen = document.getElementById("welcom-screen");
const cardScreen = document.getElementById("card-screen");
const finalScreen = document.getElementById("final-screen");
const typingText = document.getElementById("typing-text");
const heartTrigger = document.getElementById("heart-trigger");

const message = 'some friendships happen by chance and end with time. Ours became one of the most valuable of my life. Happy Birthday , bestie';

// کلیک روی پاکت
envelope.addEventListener("click", () => {
    welcomeScreen.style.display = "none";
    cardScreen.style.display = "flex";
    typeWriter();
});

// افکت تایپ
let index = 0;
function typeWriter() {
    if (index < message.length) {
        typingText.innerHTML += message.charAt(index);
        index++;
        setTimeout(typeWriter, 50);
    }
}

// کلیک روی قلب داخل کارت -> رفتن به صفحه سوم
heartTrigger.addEventListener("click", () => {
    cardScreen.style.display = "none";
    finalScreen.style.display = "flex";
    finalScreen.scrollIntoView({ behavior: 'smooth' });
});