const weights = [
        [100, -20,  10,   5,   5,  10, -20, 100],
        [-20, -50,  -2,  -2,  -2,  -2, -50, -20],
        [ 10,  -2,   1,   1,   1,   1,  -2,  10],
        [  5,  -2,   1,   0,   0,   1,  -2,   5],
        [  5,  -2,   1,   0,   0,   1,  -2,   5],
        [ 10,  -2,   1,   1,   1,   1,  -2,  10],
        [-20, -50,  -2,  -2,  -2,  -2, -50, -20],
        [100, -20,  10,   5,   5,  10, -20, 100]
    ]
const depth = 3
let nodes = 0

function evaluate(board, ai, mobility, finished) {
    let position = 0
    let pieces = 0
    for (let i = 0; i < 64; i++) {
        if (!board[i]) continue
        const sign = board[i] === ai ? 1 : -1
        position += sign * weights[Math.floor(i / 8)][i % 8]
        pieces += sign
    }
    if (finished) return 1000 * pieces
    return position + 5 * mobility + pieces
}

function minimax(board, turn, ai, remaining, alpha, beta) {
    nodes++
    const moves = legalMoves(board, turn)
    const opponent = other(turn)
    const maximize = turn === ai
    if (remaining === 0 || !moves.length) {
        const replies = legalMoves(board, opponent)
        const finished = !moves.length && !replies.length
        if (finished || remaining === 0) {
            const difference = moves.length - replies.length
            return evaluate(board, ai, maximize ? difference : -difference, finished)
        }
        return minimax(board, opponent, ai, remaining, alpha, beta)
    }
    let best = maximize ? -Infinity : Infinity
    for (const move of moves) {
        const next = play(board, move, turn)
        const value = minimax(next, opponent, ai, remaining - 1, alpha, beta)
        if (maximize) {
            best = Math.max(best, value)
            alpha = Math.max(alpha, best)
        } else {
            best = Math.min(best, value)
            beta = Math.min(beta, best)
        }
        // Neither player needs the remaining branches to decide.
        if (beta <= alpha) break
    }
    return best
}

function chooseMove(board, ai) {
    nodes = 0
    let best = -Infinity
    let choice = null
    for (const move of legalMoves(board, ai)) {
        const next = play(board, move, ai)
        const value = minimax(next, other(ai), ai, depth - 1, best, Infinity)
        if (value > best) {
            best = value
            choice = move
        }
    }
    return choice
}
