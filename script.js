document.addEventListener('DOMContentLoaded', () => {
    const gameBoard = document.getElementById('game-board');
    const gridSize = 10; // Example grid size

    // Create a simple grid for demonstration
    gameBoard.style.gridTemplateColumns = `repeat(${gridSize}, 40px)`;
    gameBoard.style.gridTemplateRows = `repeat(${gridSize}, 40px)`;

    for (let i = 0; i < gridSize * gridSize; i++) {
        const cell = document.createElement('div');
        cell.classList.add('cell');
        // Add some basic styling for cells (can be moved to CSS)
        cell.style.width = '40px';
        cell.style.height = '40px';
        cell.style.border = '1px solid #ccc';
        gameBoard.appendChild(cell);
    }
});