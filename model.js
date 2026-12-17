// Square numbers go from 0 to 63 in row order.
function opening() {
    const board = Array(64).fill("")
    board[27] = board[36] = "W"
    board[28] = board[35] = "B"
    return board
}

function other(player) {
    return player === "B" ? "W" : "B"
}

function flips(board, square, player) {
    if (board[square]) return []
    const result = []
    for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
            if (dr === 0 && dc === 0) continue
            let r = Math.floor(square / 8) + dr
            let c = square % 8 + dc
            const line = []
            while (r >= 0 && r < 8 && c >= 0 && c < 8) {
                const i = r * 8 + c
                if (board[i] !== other(player)) {
                    if (board[i] === player) result.push(...line)
                    break
                }
                line.push(i)
                r += dr
                c += dc
            }
        }
    }
    return result
}

function legalMoves(board, player) {
    const moves = []
    for (let i = 0; i < 64; i++) {
        if (flips(board, i, player).length) moves.push(i)
    }
    return moves
}

// Call only for legal moves. Keep the original board for other branches.
function play(board, square, player) {
    const next = board.slice()
    next[square] = player
    for (const i of flips(board, square, player)) next[i] = player
    return next
}
