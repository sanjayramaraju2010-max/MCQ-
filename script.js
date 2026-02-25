let answers = {
1:"A",
2:"B",
3:"C",
4:"D"
};

let total = 40;
let current = 1;
let userAnswers = {};
let score = 0;

function selectAnswer(letter){

userAnswers[current] = letter;

document.querySelectorAll('.answers button')
.forEach(b=>b.classList.remove('selected'));

document.getElementById(letter).classList.add('selected');

updateGrid();
}

function next(){
if(current<total){
current++;
updateUI();
}
}

function prev(){
if(current>1){
current--;
updateUI();
}
}

function updateUI(){
document.getElementById("qnum").innerText=current;

document.querySelectorAll('.answers button')
.forEach(b=>b.classList.remove('selected'));

if(userAnswers[current]){
document.getElementById(userAnswers[current])
.classList.add('selected');
}
}

function finish(){

score=0;

for(let i=1;i<=total;i++){
if(userAnswers[i]==answers[i]) score++;
}

document.getElementById("score").innerText=score;

alert("Score: "+score+"/"+total);
}

function updateGrid(){

let grid=document.getElementById("grid");
grid.innerHTML="";

for(let i=1;i<=total;i++){

let btn=document.createElement("button");
btn.innerText=i;

if(userAnswers[i]){
btn.style.background="#2e86de";
btn.style.color="white";
}

btn.onclick=function(){
current=i;
updateUI();
}

grid.appendChild(btn);
}
}

updateGrid();

let time=2700;

setInterval(()=>{

time--;

let m=Math.floor(time/60);
let s=time%60;

document.getElementById("timer").innerText=
m+":"+s.toString().padStart(2,"0");

},1000);
