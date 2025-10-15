let gameseq=[];
let userseq=[];
 let randombutn=["yellow","violet","purple","red"];
let started=false;
let level=0;
let h2=document.querySelector("h2");
let button=document.querySelector(".startgame");
button.addEventListener("click",function(){
    if(started==false){
 started=true;
    levelup();
    }
    });
    function gameflash(button){
        button.classList.add("flash");
        setTimeout(function(){
             button.classList.remove("flash");
        },150);
    }
       function userflash(button){
        button.classList.add("userflash");
        setTimeout(function(){
             button.classList.remove("userflash");
        },150);
    }
    function levelup(){ 
        userseq=[];
        level++;
        h2.innerText=`level ${level}`;
        let randbuttonindex=Math.floor(Math.random()*randombutn.length);
        let randbuttoncolor=randombutn[randbuttonindex];
        let randbtn=document.querySelector(`.button-${randbuttoncolor}`);
        gameseq.push(randbuttoncolor);
        console.log(gameseq); 
        gameflash(randbtn);   
    }
    function checkans(index){
        if(userseq[index]==gameseq[index]){
             if(userseq.length==gameseq.length){
                setTimeout(levelup,1000);

             } 
        }else{
            h2.innerHTML=`Game Over your good score was <b s">${level}</b> <br>Press any key to start again.`;
            document.querySelector("body").style.backgroundColor="red";
            setTimeout(function(){
                  document.querySelector("body").style.backgroundColor="white";
            },150);
            reset();
        }

    } 
    function buttonpress(){
        let btn=this;
        userflash(btn);
        let usercolor=btn.getAttribute("id");
        userseq.push(usercolor);
        console.log(userseq);
        checkans(userseq.length-1);
    }
    let allbuttons=document.querySelectorAll(".button");
    for(btns of allbuttons){
        btns.addEventListener("click",buttonpress);
    }
   function reset(){
    started=false;
    userseq=[];
    gameseq=[];
    level=0;
   }
    