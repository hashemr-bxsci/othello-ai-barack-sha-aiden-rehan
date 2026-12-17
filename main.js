const grid = document.querySelector("#board")
const modes = document.querySelectorAll("nav button")
const names = {B:"Black", W:"White"}
let board, turn, timer, mode = 1

function start(number) {
    clearTimeout(timer)
    mode = number
    board = opening()
    turn = "B"
    nodes = 0
    modes.forEach((button, i) => button.setAttribute("aria-pressed", mode === i+1))
    draw()
}

function move(square) {
    board = play(board, square, turn)
    turn = other(turn)
    draw()
}

function draw() {
    let moves = legalMoves(board, turn)
    let note = ""
    if (!moves.length) {
        note = names[turn] + " passes. "
        turn = other(turn)
        moves = legalMoves(board, turn)
    }
    const b = board.filter(x => x === "B").length
    const w = board.filter(x => x === "W").length
    let message = names[turn] + "'s turn"
    if (!moves.length) {
        message = b === w ? "Draw" : b > w ? "Black wins" : "White wins"
        note = "Game over. "
    }
    document.querySelector("#score").textContent = message + "  B:" + b + " W:" + w
    document.querySelector("#info").textContent = note + "Depth " + depth + " · Last AI search: " + nodes + " nodes"
    const bot = mode === 2 || (mode === 1 && turn === "W")
    grid.replaceChildren()
    board.forEach((piece, i) => {
        const cell = document.createElement("button")
        const legal = moves.includes(i)
        cell.className = legal ? "legal" : piece
        cell.disabled = bot || !legal
        const label = String.fromCharCode(65 + i%8) + (1 + Math.floor(i/8))
        cell.setAttribute("aria-label", label + " " + (names[piece] || (legal ? "legal move" : "empty")))
        cell.onclick = () => move(i)
        grid.append(cell)
    })
    if (bot && moves.length) timer = setTimeout(() => move(chooseMove(board, turn)), 400)
}

modes.forEach((button, i) => button.onclick = () => start(i+1))
document.querySelector("#restart").onclick = () => start(mode)
document.onkeydown = event => {
    if (event.key.toLowerCase() === "r") start(mode)
    if (["1","2","3"].includes(event.key)) start(Number(event.key))
}
start(1)
