
let humanScore = 0;
let computerScore = 0;


const rockButton = document.querySelector('#rock');
const paperButton = document.querySelector('#paper');
const scissorsButton = document.querySelector('#scissors');
const roundResultDisplay = document.querySelector('#round-result');
const scoreDisplay = document.querySelector('#score');
const winnerDisplay = document.querySelector('#winner-announcement');
const retryButton = document.querySelector('#retryButton');



rockButton.addEventListener('click', () => {
  playRound('Rock', getComputerChoice());
});

paperButton.addEventListener('click', () => {
  playRound('Paper', getComputerChoice());
});

scissorsButton.addEventListener('click', () => {
  playRound('Scissors', getComputerChoice());
});

retryButton.addEventListener('click',resetGame);


function getComputerChoice() {
  const choices = ['Rock', 'Paper', 'Scissors'];
  const randomIndex = Math.floor(Math.random() * choices.length);
  const computerChoice = choices[randomIndex];
  return computerChoice;
}


function playRound(humanChoice, computerChoice) {
  const human = humanChoice.toLowerCase();
  const computer = computerChoice.toLowerCase();

  
  if (human === computer) {
    roundResultDisplay.textContent = `It's a tie! You both chose ${human}.`;
  } 
 
  else if (
    (human === 'rock' && computer === 'scissors') ||
    (human === 'paper' && computer === 'rock') ||
    (human === 'scissors' && computer === 'paper')
  ) {
    humanScore++;
    roundResultDisplay.textContent = `You win! ${humanChoice} beats ${computerChoice}.`;
  } 

  else {
    computerScore++;
    roundResultDisplay.textContent = `You lose! ${computerChoice} beats ${humanChoice}.`;
  }

  
  scoreDisplay.textContent = `Player: ${humanScore} - Computer: ${computerScore}`;

  
  checkForWinner();
}


function checkForWinner() {
  if (humanScore >= 5) {
    winnerDisplay.textContent = "Congratulations! You won the game!";
    disableButtons();
  } else if (computerScore >= 5) {
    winnerDisplay.textContent = "The computer wins! Better luck next time.";
    disableButtons();
  }
}


function disableButtons() {
  rockButton.disabled = true;
  paperButton.disabled = true;
  scissorsButton.disabled = true;
  retryButton.classList.remove('hidden');
}

function resetGame() {
  humanScore = 0;
  computerScore = 0;

  scoreDisplay.textContent = 'Player: 0 - Computer: 0';
  roundResultDisplay.textContent = "Click a button to start the game!";
  winnerDisplay.textContent = "";

  rockButton.disabled = false;
  paperButton.disabled = false;
  scissorsButton.disabled = false;

  retryButton.classList.add('hidden');
}