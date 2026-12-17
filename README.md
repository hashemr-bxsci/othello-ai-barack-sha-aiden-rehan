# Corner Compass | Othello

Open index.html in a browser. For GitHub Pages, upload the extracted contents with index.html at the repository root. In Settings → Pages choose Deploy from a branch, main, /(root), then Save.

## Playing

Black moves first. Click a pale dot to trap a line of opposing discs between two of yours. All trapped lines flip, including diagonals. A player with no legal move passes automatically. When neither can move, the higher disc count wins. Equal counts tie.

- 1 plays Black against the computer.
- 2 lets two computers play.
- 3 lets two people share the board.
- R restarts. Changing modes starts a fresh game.

## How the computer chooses

The computer tries each legal move on a copy of the board. At depth 3 it considers its move, the opponent's reply and its next move. Passes do not count toward depth.

Minimax chooses the highest score on the computer's turn and the lowest on the opponent's. Alpha tracks the best lower bound and beta the best upper bound. If beta falls to alpha or below, the remaining moves in that branch cannot change the decision. The node count shows how many minimax calls the last search made.

The heuristic is position difference + 5 × legal move difference + disc difference. Each difference is AI minus opponent. Corners get 100 because they cannot flip. The diagonal square beside a corner gets −50 because playing there can give away the corner. A finished game uses only the final disc difference times 1000.

## Files

- model.js handles the rules. agent.js contains the weights and search. main.js handles turns and controls. index.html contains the layout and colors.
- For the Pygame version, open a terminal inside python, run `python -m pip install -r requirements.txt`, then `python main.py`. Same keyboard shortcuts, plus Esc to quit. model.py and agent.py handle rules and search, view.py draws the game and main.py handles input and turns.
