let h4=document.querySelector("h4");
let h3=document.querySelector("h3");
let btns=document.querySelectorAll(".box");
let body=document.querySelector("body");


let btnsClass=["box1","box2","box3","box4"];
let gameSeq=[];
let userSeq=[];

let started=false;
let level=0;
let maxScore=0;

document.addEventListener("keypress",function(){
    if(started==false){
        started=true;
        levelUp();
    }

});

function levelUp(){
    level++;
    maxScore=Math.max(level,maxScore);
    h3.innerHTML=`Highest Score : ${maxScore}`;
    h4.innerText=`Level ${level}`;
    let randInd=Math.floor(Math.random()*4);
    let randBtn=btnsClass[randInd];
    let btn=document.querySelector(`.${randBtn}`);
    gameSeq.push(randBtn);
    console.log("gameSeq : ",gameSeq);
    setTimeout(()=>flash(btn),500);
}

function flash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },150);
}
function flashR(btn){
    btn.classList.add("flashR");
    setTimeout(function(){
        btn.classList.remove("flashR");
    },100);
}

for(let btn of btns){
    btn.addEventListener("click",function(e){
        if(started==true){
        flash(btn);
        userSeq.push(e.target.classList[1]);
        check();
        }
    });
}

function check(){
    let ind=userSeq.length-1;
    if(userSeq[ind]!=gameSeq[ind]){
        h4.innerHTML=`Game Over! Your Score : <b>${level}</b><br>Press any key to start the game `

        reset();
    }
    if(ind==gameSeq.length-1){
        levelUp();
        userSeq=[];
    }
}

function reset(){
    level=0;
    started=false;
    gameSeq=[];
    userSeq=[];
    flashR(body);
}



