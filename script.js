let choices=document.querySelectorAll(".choice");
let msg=document.querySelector(".msg");
let userScore=0;
let compScore=0;
let userScores=document.querySelector("#user-score");
let compscores=document.querySelector("#comp-score");
genCompChoice=()=>{
   let options=["rock","paper","scissors"];
   let r=Math.floor(Math.random()*3);
   return options[r];
};
const showWinner=(userWin,userChoice,compChoice)=>{
if(userWin){
  userScore++;
  userScores.innerHTML=userScore;
   msg.innerHTML=`You win! ${userChoice} beats ${compChoice}`;
   msg.style.backgroundColor="green";
}else{
   
   compScore++;
   compscores.innerHTML=compScore;
msg.innerHTML=`You lose! ${compChoice} beats ${userChoice} `;
  msg.style.backgroundColor="red";
}
};
const drawGame=()=>{
    msg.innerHTML="It's a draw , Play Again";
      msg.style.backgroundColor="black";
}
const playGame=(userChoice)=>{
   console.log(`userchoice=${userChoice}`);
   let compChoice=genCompChoice();
   console.log(`compChoice=${compChoice}`);
   if(userChoice===compChoice){
      drawGame();
   }else{
      let userWin=true;
      if(userChoice==="rock"){
         userWin=compChoice==="paper"?false:true;
      }else if(userChoice==="paper"){
         userWin=compChoice==="scissors"?false:true;
      }else{
         userWin=compChoice==="rock"?false:true;
      }
      showWinner(userWin,userChoice,compChoice);
   }
};
choices.forEach((choice)=>{
 choice.addEventListener("click",()=>{
    console.log("choice was clicked");
    let userChoice=choice.getAttribute("id");
      
        playGame(userChoice);
 })
});