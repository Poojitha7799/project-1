you=0;
robot=0;
let choices=document.querySelectorAll(".choice");
let msg=document.querySelector("#msg");
let score1=document.querySelector("#score1");
let score2=document.querySelector("#score2");
const gencompchoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
  }
 function winner(userwin)
  {
    if(userwin===true){
      you++;
      score1.innerText=you
      msg.innerText="you won the game!";
    }
    else{
      robot++;
      score2.innerText=robot;
      msg.innerText="you lost the game!"
    }
  }
const playgame=(userchoice)=>{
  robotchoice=gencompchoice();
  console.log(robotchoice,"robot");
  if(userchoice===robotchoice)
    {
      draw();
    }
    else
    {
      let userwin=true;
     if(userchoice==="paper")
      {
        userwin=robotchoice==="scissors"?false:true;
      }
    else if(userchoice==="rock")
      {
        userwin=robotchoice==="paper"?false:true;
      }
      else
      {
        userwin=robotchoice==="rock"?false:true;
      }
      winner(userwin);
    }
    } 
    function draw()
    {
    msg.innerText="game was draw!play again"
    msg.style.color="black"
    }
  choices.forEach((choice) => {
      choice.addEventListener("click", () => {
        const userchoice = choice.getAttribute("id");
        console.log(userchoice);
        playgame(userchoice);
      });
    });

