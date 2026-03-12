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
  playerMoveHistory = []; // Clear CPU learning when game resets
}

resetButton.addEventListener('click', resetGame);

const determineWinner = (userChoice, computerChoice) => {
  if(userChoice === computerChoice) {
    return "It's a tie!";
  }
  if(userChoice === 'rock') {
    if(computerChoice === 'paper') {
      return 'You Lost!';
    } else {
      return 'You Won!';
    }
  }
  if(userChoice === 'paper') {
    if(computerChoice === 'scissors') {
      return 'You Lost!';
    } else {
      return 'You Won!';
    }
  }
  if(userChoice === 'scissors') {
    if(computerChoice === 'rock') {
      return 'You Lost!';
    } else {
      return 'You Won!';
    }
  }
};