const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");

let currentPlayer = "X";

let gameActive = true;

let board = ["", "", "", "", "", "", "", "", ""];

const winPatterns = [

    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6]

];

function handleClick() {

    const index = this.dataset.index;

    if (board[index] != "" || !gameActive)
        return;

    board[index] = currentPlayer;

    this.textContent = currentPlayer;

    checkWinner();

}

function checkWinner() {

    let won = false;

    for (let pattern of winPatterns) {

        const [a, b, c] = pattern;

        if (

            board[a] &&
            board[a] == board[b] &&
            board[a] == board[c]

        ) {

            won = true;

            document.querySelectorAll(".cell")[a].classList.add("win");
            document.querySelectorAll(".cell")[b].classList.add("win");
            document.querySelectorAll(".cell")[c].classList.add("win");

            break;

        }

    }

    if (won) {

        statusText.innerHTML = `🎉 Player ${currentPlayer} Wins!`;

        gameActive = false;

        return;

    }

    if (!board.includes("")) {

        statusText.innerHTML = "🤝 It's a Draw!";

        gameActive = false;

        return;

    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    statusText.innerHTML = `Player ${currentPlayer} Turn`;

}

restartBtn.addEventListener("click", () => {

    board = ["", "", "", "", "", "", "", "", ""];

    currentPlayer = "X";

    gameActive = true;

    statusText.innerHTML = "Player X Turn";

    cells.forEach(cell => {

        cell.textContent = "";
        cell.classList.remove("win");

    });

});

cells.forEach(cell => {

    cell.addEventListener("click", handleClick);

});