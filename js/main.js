class TicTacToe {
    constructor() {
        this.boardEl = document.querySelector(".board");
        this.statusEl = document.getElementById("status");
        this.resetBtn = document.getElementById("resetBtn");

        this.state = Array(9).fill(null);
        this.currentPlayer = "X";
        this.gameActive = true;
        this.moves = 0;

        this.createBoard();
        this.updateStatus(`${this.currentPlayer}'s turn`);

        if (this.resetBtn) {
            this.resetBtn.addEventListener("click", () => this.resetGame());
        }
    }

    createBoard() {
        if (!this.boardEl) return;
        this.boardEl.innerHTML = "";

        for (let i = 0; i < 9; i++) {
            const cell = document.createElement("div");
            cell.className = "block";
            cell.dataset.index = i;
            cell.id = `cell-${i + 1}`;
            cell.tabIndex = 0;
            cell.setAttribute("role", "button");
            cell.setAttribute("aria-label", `Cell ${i + 1}`);

            cell.addEventListener("click", (e) =>
                this.handleAction(e.currentTarget || e.target),
            );
            cell.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    this.handleAction(e.currentTarget || e.target);
                }
            });

            this.boardEl.appendChild(cell);
        }
    }

    handleAction(cell) {
        const idx = Number(cell.dataset.index);
        if (!this.gameActive || this.state[idx]) return;

        this.placeMark(cell, idx, this.currentPlayer);
        this.moves += 1;

        const winner = this.checkWin();
        if (winner) {
            this.gameActive = false;
            this.updateStatus(`${winner} wins!`);
            return;
        }

        if (this.moves >= 9) {
            this.gameActive = false;
            this.updateStatus("Draw");
            return;
        }

        this.currentPlayer = this.currentPlayer === "X" ? "O" : "X";
        this.updateStatus(`${this.currentPlayer}'s turn`);
    }

    placeMark(cell, idx, player) {
        this.state[idx] = player;
        cell.textContent = player;
        cell.classList.add(player.toLowerCase());
        cell.setAttribute("aria-label", `Cell ${idx + 1} — ${player}`);
    }

    checkWin() {
        const combos = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            [0, 4, 8],
            [2, 4, 6],
        ];

        for (const [a, b, c] of combos) {
            if (
                this.state[a] &&
                this.state[a] === this.state[b] &&
                this.state[a] === this.state[c]
            ) {
                [a, b, c].forEach((i) => {
                    const el = this.boardEl.querySelector(
                        `[data-index="${i}"]`,
                    );
                    if (el) el.classList.add("win");
                });
                return this.state[a];
            }
        }

        return null;
    }

    updateStatus(text) {
        if (this.statusEl) this.statusEl.textContent = text;
    }

    resetGame() {
        this.state.fill(null);
        this.moves = 0;
        this.currentPlayer = "X";
        this.gameActive = true;
        this.updateStatus(`${this.currentPlayer}'s turn`);

        const cells = this.boardEl.querySelectorAll(".block");
        cells.forEach((c) => {
            c.textContent = "";
            c.classList.remove("x", "o", "win");
            c.setAttribute("aria-label", `Cell ${c.dataset.index}`);
        });
    }
}

document.addEventListener("DOMContentLoaded", () => {
    window.game = new TicTacToe();
});
