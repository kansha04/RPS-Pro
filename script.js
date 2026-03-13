const rockButton = document.getElementById('rock');
const paperButton = document.getElementById('paper');
const scissorsButton = document.getElementById('scissors');
const resetButton = document.getElementById('reset-button');
const result = document.getElementById('result');

let userChoice = '';
let playerMoveHistory = []; // Track player's moves for pattern learning
const HISTORY_SIZE = 10; // Number of moves to analyze
rockButton.addEventListener('click', () => {
    userChoice = 'rock';
    playGame(userChoice);

});
paperButton.addEventListener('click', () => {
    userChoice = 'paper';
    playGame(userChoice);
});
scissorsButton.addEventListener('click', () => {
    userChoice = 'scissors';
    playGame(userChoice);
});
const getComputerChoice = () => {
  // If CPU has enough history to learn patterns, analyze and counter
  if (playerMoveHistory.length >= HISTORY_SIZE) {
    const recentMoves = playerMoveHistory.slice(-HISTORY_SIZE);
    const moveCounts = { rock: 0, paper: 0, scissors: 0 };
    
    // Count frequency of each move
    recentMoves.forEach(move => {
      moveCounts[move]++;
    });
    
    // Find the most common move
    const mostFrequentMove = Object.keys(moveCounts).reduce((a, b) => 
      moveCounts[a] > moveCounts[b] ? a : b
    );
    
    // Counter the most frequent move (70% of time, 30% random)
    if (Math.random() < 0.7) {
      const counters = {
        'rock': 'paper',
        'paper': 'scissors',
        'scissors': 'rock'
      };
      return counters[mostFrequentMove];
    }
  }
  
  // Fallback to random choice
  let randomNumber = Math.floor(Math.random() * 3);
  switch (randomNumber) {
    case 0:
      return 'rock';
    case 1:
      return 'paper';
    case 2:
      return 'scissors';
  } 
};

const playGame = (userChoice) => {
  // Record player's move for pattern analysis
  playerMoveHistory.push(userChoice);
  
  const computerChoice = getComputerChoice();
  const result = determineWinner(userChoice, computerChoice);
  displayResult(result, userChoice, computerChoice);
  updateScore(result);
}

const displayResult = (result, userChoice, computerChoice) => {
  const resultElement = document.getElementById('result');
  resultElement.textContent = `${result} (You: ${userChoice}, Computer: ${computerChoice})`;
  
  // Remove previous classes
  resultElement.classList.remove('win', 'loss', 'tie');
  
  // Add appropriate class to change color of result
  if (result.includes('Won')) {
    resultElement.classList.add('win');
  } else if (result.includes('Lost')) {
    resultElement.classList.add('loss');
  } else {
    resultElement.classList.add('tie');
  }
}

const updateScore = (result) => {
  const playerScore = document.getElementById('player-score');
  const computerScore = document.getElementById('computer-score');
  
  if(result.includes('Won')) {
    playerScore.textContent = parseInt(playerScore.textContent) + 1;
  } else if(result.includes('Lost')) {
    computerScore.textContent = parseInt(computerScore.textContent) + 1;
  }
}

const resetGame = () => {
  document.getElementById('player-score').textContent = '0';
  document.getElementById('computer-score').textContent = '0';
  document.getElementById('result').textContent = 'Choose an option';
  document.getElementById('wins').textContent = '0';
  document.getElementById('losses').textContent = '0';
  document.getElementById('ties').textContent = '0';

  ties = 0;
  wins = 0;
  losses = 0;
  playerMoveHistory = []; // Clear CPU learning when game resets
}

resetButton.addEventListener('click', resetGame);
let ties = 0; // Track ties separately
let wins = 0; // Track wins separately
let losses = 0; // Track losses separately
const determineWinner = (userChoice, computerChoice) => {
  if(userChoice === computerChoice) {
    ties++;
    document.querySelector('#ties').textContent = ties;
    return "It's a tie!";
  }
  if(userChoice === 'rock') {
    if(computerChoice === 'paper') {
      losses++;
      document.querySelector('#losses').textContent = losses;
      return 'You Lost!';

    } else {
      wins++;
      document.querySelector('#wins').textContent = wins;
      return 'You Won!';
      
    }
  }
  if(userChoice === 'paper') {
    if(computerChoice === 'scissors') {
      losses++;
      document.querySelector('#losses').textContent = losses;
      return 'You Lost!';
    } else {
      wins++;
      document.querySelector('#wins').textContent = wins;
      return 'You Won!';
    }
  }
  if(userChoice === 'scissors') {
    if(computerChoice === 'rock') {
      losses++;
      document.querySelector('#losses').textContent = losses;
      return 'You Lost!';

    } else {
      return 'You Won!';
      wins++;
      document.querySelector('#wins').textContent = wins;
    }
  }
};