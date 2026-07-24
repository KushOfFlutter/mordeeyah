const popButton = document.getElementById("popButton");

popButton.addEventListener("click", () => {

    popButton.innerHTML = "🎉 Happy Birthday Mordeeyah!";

    // Main burst
    confetti({

                particleCount:705,

                spread:500,

                startVelocity:120,

                origin:{
                    x:0.5,
                    y:0.5
                }

            });

});

const messages = [

{
type:"me",
names:"Opeyemi",
text:"Babeeeeee!!!!!."
},

{
type:"me",
names:"Opeyemi",
text:"Happy Birthday My Babyyy!. 🎉"
},

{
type:"typing"
},

{
type:"friend",
names:"Mordeeyah",
text:"😭 Okomiii! I love you!"
},

{
type:"friend",
names:"Mordeeyah",
text:"Thank you so much ❤️"
},

{
type:"me",
names:"Opeyemi",
text:"You're one of the best soul in this universe."

},

{
type:"me",
names:"Opeyemi",
text:"I pray Allah bless your new age and remember I love you always. 🥳🎂"
},

{
type:"friend",
names:"Mordeeyah",
text:"Aamin Okomi, I am overwhelmed babyyyy!! ❤️"
},

{
type:"me",
names:"Opeyemi",
text:"i'm glad babe,Never forget how much I love you Atokemi. 🥳🎂"
},

{
type:"friend",
names:"Mordeeyah",
text:"You make me so elated and you are the best babyyyy!! ❤️"
},

{
type:"me",
names:"Opeyemi",
text:"Just like yesterday when we started this journey of love and here we are having a blast and beautiful lives. 🥳🎂"
},

{
type:"friend",
names:"Mordeeyah",
text:"Yes yes!! My King and we will be together forever!! ❤️"
},

{
type:"me",
names:"Opeyemi",
text:"Enjoy your beautiful day my stunning Queen. 🥳🎂"
},

{
type:"friend",
names:"Mordeeyah",
text:"🥳❤️❤️❤️"
},

];

let index=0;

function showMessage(){

if(index>=messages.length) return;

const msg=messages[index];

if(msg.type==="typing"){

const typing=document.createElement("div");

typing.className="typing";

typing.innerHTML=`
<span></span>
<span></span>
<span></span>
`;

chat.appendChild(typing);

chat.scrollTop=chat.scrollHeight;

setTimeout(()=>{

typing.remove();
index++;
showMessage();

},2000);

return;

}

const bubble=document.createElement("div");

bubble.className=`message ${msg.type}`;

let previousMsg = null;

for (let i = index - 1; i >= 0; i--) {
    if (messages[i].type !== "typing") {
        previousMsg = messages[i];
        break;
    }
}

const showName =
    !previousMsg || previousMsg.type !== msg.type;

if (showName && msg.names) {
    bubble.innerHTML = `
        <span class="names">${msg.names}</span>
        ${msg.text}
    `;
} else {
    bubble.innerHTML = msg.text;
}
chat.appendChild(bubble);

chat.scrollTop=chat.scrollHeight;

index++;

setTimeout(showMessage,1500);

}

showMessage();

const startBtn = document.getElementById("startBtn");

const countdown = document.getElementById("countdown");

const secondsText = document.getElementById("secondsText");

const finishMessage = document.getElementById("finishMessage");

const ring = document.getElementById("ring");

const radius = 90;

const circumference = 2 * Math.PI * radius;

ring.style.strokeDasharray = circumference;

ring.style.strokeDashoffset = 0;

startBtn.addEventListener("click", () => {

    startBtn.disabled = true;

    let total = 10;

    countdown.innerHTML = total;

    secondsText.innerHTML = total;

    ring.style.strokeDashoffset = 0;

    const timer = setInterval(() => {

        total--;

        countdown.innerHTML = total;

        secondsText.innerHTML = total;

        const offset = circumference - (total / 10) * circumference;

        ring.style.strokeDashoffset = offset;

        if(total <= 0){

            clearInterval(timer);

            countdown.innerHTML = "🎉";

            finishMessage.classList.add("show");

            confetti({

                particleCount:700,

                spread:500,

                startVelocity:120,

                origin:{
                    x:0.5,
                    y:0.5
                }

            });

        }

    },1000);

});
const memories = document.querySelector(".memories-section");

const memoriesTag = document.querySelector(".memories-tag");

const memoriesTitle = document.querySelector(".memories-title");

const observer = new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            memoriesTag.classList.add("show");

            setTimeout(()=>{

                memoriesTitle.classList.add("show");

            },300);

        }

    });

},{
    threshold:.4
});

observer.observe(memories);

/* JUST MORDEEYAH THINGS */

const thingCards = document.querySelectorAll(".thing-card");

const thingObserver = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{
threshold:.25
});

thingCards.forEach(card=>{

thingObserver.observe(card);

});

/* FINAL SECTION */

const finalSection = document.querySelector(".final-section");

const finalObserver = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

finalSection.classList.add("show");

}

});

},{
threshold:.3
});

finalObserver.observe(finalSection);

const container = document.getElementById("background-effects");

const emojis = [
    "💖",
    "✨",
    "🎈",
    "💜",
    "⭐",
    "🎉"
];

function createFloatingItem(){

    const item = document.createElement("div");

    item.className = "floating-item";

    item.innerHTML =
        emojis[Math.floor(Math.random()*emojis.length)];

    item.style.left = Math.random()*100 + "vw";

    item.style.fontSize =
        (18 + Math.random()*30) + "px";

    item.style.animationDuration =
        (8 + Math.random()*10) + "s";

    item.style.animationDelay =
        Math.random()*3 + "s";

    container.appendChild(item);

    setTimeout(()=>{
        item.remove();
    },18000);

}

setInterval(createFloatingItem,600);

// Initial batch
for(let i=0;i<25;i++){
    setTimeout(createFloatingItem,i*200);
}