const envelope = document.getElementById("envelope");
const welcomeScreen =
document.getElementById("welcom-screen")
const cardScreen =
document.getElementById("card-screen")
const typingText =
document.getElementById("typing-text")
const nextpart =
document.getElementById("nextpart")

const message ='  some friendships happen by chance and end with time. Ours became one of the most valuable of my life. Happy Birthday , bestie ' ;

envelope.addEventListener("click",() => 
{
    
    welcomeScreen.style.display="none";
    cardScreen.style.display="flex",
    typeWriter();
});
let index = 0;
function typeWriter(){
    if(index< message.length){
        typingText.innerHTML+=message.charAt(index);
        index++;
        setTimeout(typeWriter,50);
    }
}