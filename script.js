let tabuleiro = ["", "", "", "", "", "", "", "", ""];
let jogadorAtual = "X";
let jogoAcabou = false;
document.querySelectorAll(".cell").forEach((cell, index) => {
    cell.addEventListener("click", () => {
        if (tabuleiro[index] === "" && !jogoAcabou) {
            tabuleiro[index] = jogadorAtual;
            cell.textContent = jogadorAtual;
            verificarVencedor();
            if (jogoAcabou) return;
            jogadorAtual = jogadorAtual === "X" ? "O" : "X";
            document.getElementById("indicador-vez").textContent = `É a vez do jogador ${jogadorAtual}`;
        }
    });
});
function reiniciarJogo() {
    tabuleiro = ["", "", "", "", "", "", "", "", ""];
    jogadorAtual = "X";
    jogoAcabou = false;
    document.getElementById("indicador-vez").textContent = `É a vez do jogador ${jogadorAtual}`;
    const cell = document.querySelectorAll(".cell");
    cell.forEach((cell) => {
        cell.textContent = "";
    });

};
function verificarVencedor() {
    const combinacoesVencedoras = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6] 
    ];
for (const combinacao of combinacoesVencedoras) {
    const [a, b, c] = combinacao;
    if (tabuleiro[a] && tabuleiro[a] === tabuleiro[b] && tabuleiro[a] === tabuleiro[c]) {
        jogoAcabou = true;
        document.getElementById("indicador-vez").textContent = `O jogador ${jogadorAtual} venceu!`;
        return;
    }
}
if (!tabuleiro.includes("")) {
    jogoAcabou = true;
    document.getElementById("indicador-vez").textContent = "O jogo terminou em empate!";
}
};
document.getElementById("reset-button").addEventListener("click", reiniciarJogo);
