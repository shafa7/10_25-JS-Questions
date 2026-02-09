function rockPaperScissors(player1, player2){
    if(player1 == 'rock'){
        if(player2 == 'rock'){
            return 'Draw'
        }
        if(player2 == 'paper'){
            return 'Player 2 wins'
        }
        if(player2 == 'scissors'){
            return 'Player 1 wins'
        }
    }
    if(player1 == 'paper'){
        if(player2 == 'rock'){
            return 'Player 1 wins'
        }
        if(player2 == 'paper'){
            return 'Draw'
        }
        if(player2 == 'scissors'){
            return 'Player 2 wins'
        }
    }
    if(player1 == 'scissors'){
        if(player2 == 'rock'){
            return 'Player 2 wins'
        }
        if(player2 == 'paper'){
            return 'Player 1 wins'
        }
        if(player2 == 'scissors'){
            return 'Draw'
        }
    }
}

var result = rockPaperScissors('rock', 'paper')

console.log(result)