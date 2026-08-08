//your JS code here. If required.
let player1;
let player2;
let currentPlayer = "x";

let board = ["", "", "", "", "", "", "", "", ""];

const submit = document.getElementById("submit");

submit.addEventListener("click", function (event) {
    event.preventDefault();

    player1 = document.getElementById("player-1").value;
    player2 = document.getElementById("player-2").value;

    if (player1 === "" || player2 === "") {
        return;
    }

    document.getElementById("playerForm").style.display = "none";
    document.getElementById("game").style.display = "block";

    document.querySelector(".message").textContent =
        player1 + ", you're up";
});

const cells = document.querySelectorAll(".cell");

cells.forEach(function (cell) {
    cell.addEventListener("click", function () {
        const id = this.id;

        // Don't allow an already occupied cell
        if (board[id] !== "") {
            return;
        }

        board[id] = currentPlayer;
        this.textContent = currentPlayer;

        if (checkWinner()) {
            const winner = currentPlayer === "x" ? player1 : player2;

            document.querySelector(".message").textContent =
                winner + " congratulations you won!";

            return;
        }

        // Change player
        if (currentPlayer === "x") {
            currentPlayer = "o";
            document.querySelector(".message").textContent =
                player2 + ", you're up";
        } else {
            currentPlayer = "x";
            document.querySelector(".message").textContent =
                player1 + ", you're up";
        }
    });
});

function checkWinner() {
    const winningCombinations = [
        [1, 2, 3],
        [4, 5, 6],
        [7, 8, 9],
        [1, 4, 7],
        [2, 5, 8],
        [3, 6, 9],
        [1, 5, 9],
        [3, 5, 7]
    ];

    for (let combination of winningCombinations) {
        const a = combination[0];
        const b = combination[1];
        const c = combination[2];

        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[a] === board[c]
        ) {
            return true;
        }
    }

    return false;
}  