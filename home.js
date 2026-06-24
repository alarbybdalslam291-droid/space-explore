
const starsContainer =
document.getElementById("stars");

for(let i=0;i<300;i++){

const star =
document.createElement("div");

star.classList.add("star");

star.style.left =
Math.random()*100+"%";

star.style.top =
Math.random()*100+"%";

star.style.animationDuration =
Math.random()*3+1+"s";

starsContainer.appendChild(star);

}




const planets = document.querySelectorAll(".planet-small");

const data = {
    mercury:"أقرب كوكب للشمس.",
    venus:"أكثر الكواكب حرارة.",
    earth2:"كوكبنا الجميل.",
    mars2:"الكوكب الأحمر."
};

planets.forEach(planet=>{

    planet.addEventListener("click",()=>{

        let name = [...planet.classList][1];

        document.getElementById("planetTitle").innerText =
        name.toUpperCase();

        document.getElementById("planetText").innerText =
        data[name];

        document.getElementById("planetInfo").style.display =
        "block";

    });

});

function closePlanet(){

document.getElementById("planetInfo").style.display =
"none";

}



const launchBtn =
document.getElementById("launchBtn");

const rocket =
document.getElementById("rocket");

const countdown =
document.getElementById("countdown");

launchBtn.addEventListener("click",()=>{

    let count = 10;

    countdown.innerText =
    count;

    const timer = setInterval(()=>{

        count--;

        countdown.innerText =
        count;

        if(count <= 0){

            clearInterval(timer);

            countdown.innerText =
            "🚀 تم الإطلاق";

            rocket.classList.add("launch");

        }

    },1000);

});



const quizData = [

{
question:"ما أكبر كوكب في المجموعة الشمسية؟",
answers:[
"الأرض",
"المشتري",
"المريخ",
"عطارد"
],
correct:1
},

{
question:"ما الكوكب الأحمر؟",
answers:[
"المريخ",
"الزهرة",
"زحل",
"الأرض"
],
correct:0
},

{
question:"ما أقرب كوكب للشمس؟",
answers:[
"الزهرة",
"المريخ",
"عطارد",
"الأرض"
],
correct:2
},

{
question:"كم عدد كواكب المجموعة الشمسية؟",
answers:[
"7",
"8",
"9",
"10"
],
correct:1
}

];

let currentQuestion = 0;
let score = 0;

const question =
document.getElementById("question");

const answers =
document.getElementById("answers");

const nextBtn =
document.getElementById("nextBtn");

const result =
document.getElementById("result");

function loadQuestion(){

let q = quizData[currentQuestion];

question.innerText =
q.question;

answers.innerHTML = "";

q.answers.forEach((answer,index)=>{

const btn =
document.createElement("button");

btn.classList.add("answer-btn");

btn.innerText = answer;

btn.onclick = ()=>{

if(index === q.correct){
score++;
}

document
.querySelectorAll(".answer-btn")
.forEach(b=>{
b.disabled = true;
});

};

answers.appendChild(btn);

});

}

loadQuestion();

nextBtn.addEventListener("click",()=>{

currentQuestion++;

if(currentQuestion < quizData.length){

loadQuestion();

}else{

question.style.display = "none";
answers.style.display = "none";
nextBtn.style.display = "none";

result.innerHTML =
`🏆 نتيجتك ${score} من ${quizData.length}`;

localStorage.setItem(
"spaceScore",
score
);

}

});


window.addEventListener("load",()=>{

let best =
localStorage.getItem("spaceScore");

if(best >= 4){

document.getElementById(
"achievementBox"
).innerHTML =
"🏆 خبير فضاء";

}else if(best >= 2){

document.getElementById(
"achievementBox"
).innerHTML =
"🚀 مستكشف فضاء";

}else{

document.getElementById(
"achievementBox"
).innerHTML =
"🌍 مبتدئ";

}

});


const canvas =
document.getElementById("galaxy");

const ctx =
canvas.getContext("2d");

canvas.width =
window.innerWidth;

canvas.height =
window.innerHeight;

const stars = [];

for(let i=0;i<1000;i++){

stars.push({

x:Math.random()*canvas.width,

y:Math.random()*canvas.height,

radius:Math.random()*2,

speed:Math.random()*0.5

});

}

function animateGalaxy(){

ctx.clearRect(
0,
0,
canvas.width,
canvas.height
);

stars.forEach(star=>{

ctx.beginPath();

ctx.arc(
star.x,
star.y,
star.radius,
0,
Math.PI*2
);

ctx.fillStyle="white";

ctx.fill();

star.y += star.speed;

if(star.y > canvas.height){

star.y = 0;

star.x =
Math.random()*canvas.width;

}

});

requestAnimationFrame(
animateGalaxy
);

}

animateGalaxy();

window.addEventListener(
"resize",
()=>{

canvas.width =
window.innerWidth;

canvas.height =
window.innerHeight;

}
);

let visits =
localStorage.getItem("visits");

if(!visits){

visits = 0;

}

visits++;

localStorage.setItem(
"visits",
visits
);

document.getElementById(
"visitorCount"
).innerText =
visits;