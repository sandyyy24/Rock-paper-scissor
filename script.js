
const playBtn = document.getElementById("playBtn");
const restartBtn = document.getElementById('restart');
const gameContainer = document.getElementById('game_container');
const roundsContainer = document.getElementById("rounds");
let roundsEle = document.getElementById("round");
let playerScoreEle = document.getElementById("score");
let computerScoreEle = document.getElementById("computer_score");
const resultContainerEle = document.getElementById("result_container");
let resultEle = document.getElementById("result");
let selectionEle = document.getElementById("selection");
let scoreContainerEle = document.getElementById("score_container");
const finalResultContainerEle = document.getElementById("game_over_container");

let finalScoreEle = document.getElementById("final_score");
let finalResultEle = document.getElementById("Final_result");



playBtn.addEventListener('click', startGame);
restartBtn.addEventListener('click', startGame)

const rockBtn = document.getElementById('rock');
const paperBtn = document.getElementById('paper');
const scissorBtn = document.getElementById('scissor');

rockBtn.addEventListener('click', rock)
paperBtn.addEventListener('click', paper)
scissorBtn.addEventListener('click', scissor)

let playerMove ="";
let playerScore = 0;
let computerScore = 0;


function rock(){
  playerMove = "Rock"
  play()
 return playerMove;
}
function paper(){
  playerMove = "Paper"
  play()
  return playerMove;
}
function scissor(){
  playerMove = "Scissor"
  play()
  return playerMove;
}


function startGame(){
  
  playerScore = 0;
  computerScore = 0;
  rounds = 0;
  playerScoreEle.innerHTML = `Player: ${playerScore}`;
  computerScoreEle.innerHTML = `Computer: ${computerScore}`;
  roundsEle.innerHTML = (`Round ${rounds}`)
  gameContainer.style.display = "flex";
  playBtn.style.display = "none";
  finalResultContainerEle.style.display = "none";
  resultContainerEle.style.display = "none"
}


function play(){
  rounds++
  roundsEle.innerHTML = `ROUND ${rounds}`;
  resultContainerEle.style.display = "block"
  scoreContainerEle.style.display ="flex";

const moves =["Rock", "Paper", "Scissor"];

let randomNum = Math.floor(Math.random() * moves.length)
let computerMove = moves[randomNum];
selectionEle.innerHTML = computerMove;

  if(playerMove === computerMove){
      resultEle.style.background = "white";
      resultEle.style.color = "black";
      
      resultEle.innerHTML = "Its Tie"
  }else if
  (playerMove === "Rock" && computerMove === "Scissor" ||
    playerMove === "Paper" && computerMove === "Rock" ||
    playerMove === "Scissor" && computerMove === "Paper")
    {
      playerScore++
      playerScoreEle.innerHTML = `Player: ${playerScore}`;
      resultEle.style.background = "green";
      resultEle.innerHTML = "You Won";
      finalScoreEle.innerHTML = `Your Score: ${playerScore}`
  }else{
    computerScore++
    computerScoreEle.innerHTML = `Computer: ${computerScore}`;
    resultEle.style.background = "red";
    resultEle.innerHTML = "You Loose";
  } 


  if(rounds == 5){
  gameContainer.style.display = "none";
  finalResultContainerEle.style.display = "flex";
  playBtn.style.display = "block";
  }

  if (playerScore > computerScore){
    finalResultEle.innerHTML = "You Won"
    finalResultEle.style.background = "green";
    finalResultEle.display.color = "white";
  }else{
    finalResultEle.innerHTML = "You Loose"
    finalResultEle.style.background = "red";
    finalResultEle.style.color = "white";
  }
}


