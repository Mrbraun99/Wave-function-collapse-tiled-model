importScripts("https://cdn.jsdelivr.net/gh/Mrbraun99/Utils/FnLib/dist/main.js");

const Direction = Object.freeze({
    LEFT: "LEFT",
    RIGHT: "RIGHT",
    UP: "UP",
    DOWN: "DOWN",
});

const DirectionVector = Object.freeze({
    UP: { x: 0, y: -1 },
    DOWN: { x: 0, y: 1 },
    LEFT: { x: -1, y: 0 },
    RIGHT: { x: 1, y: 0 },
});

const opposite_dir = { "LEFT": "RIGHT", "RIGHT": "LEFT", "UP": "DOWN", "DOWN": "UP" };

const MAX_ITERATION = 20000;

var connections;
var options_mask;
var iteration;

self.onmessage = function (event) {
    connections = event.data.connections;
    options_mask = event.data.options_mask;
    iteration = 0;

    try {
        solve(event.data.grid);
    } catch (e) {
        if (e?.type === "SolutionFound") {
            self.postMessage({ "pos": event.data.pos, "grid": e.grid });
            return;
        }

        if (e?.type === "SolutionNotFound") {
            self.postMessage({ "pos": event.data.pos, "grid": null });
            return;
        }

        throw e;
    }

    self.postMessage({ "pos": event.data.pos, "grid": null });
};

function solve(grid) {
    iteration++;

    if (iteration >= MAX_ITERATION) {
        throw { "type": "SolutionNotFound", "grid": grid };
    }

    const sizeX = FnLib.Array2D.getSizeX(grid);
    const sizeY = FnLib.Array2D.getSizeY(grid);

    for (let y = 0; y < sizeY; y++) {
        for (let x = 0; x < sizeX; x++) {
            if (!FnLib.isArray(grid[y][x])) {
                const cell = { x: x, y: y };
                let options = options_mask;

                for (const dir of Object.values(Direction)) {
                    const offset = DirectionVector[dir];

                    if (cell.x + offset.x >= 0 && cell.x + offset.x < sizeX && cell.y + offset.y >= 0 && cell.y + offset.y < sizeY) {
                        if (FnLib.isArray(grid[cell.y + offset.y][cell.x + offset.x])) {
                            options &= connections[grid[cell.y + offset.y][cell.x + offset.x][0]][opposite_dir[dir]];
                        }
                    }
                }

                if (options == 0n) return;

                grid[y][x] = options;
            }
        }
    }

    if (FnLib.Array2D.every(grid, e => FnLib.isArray(e))) {
        throw { "type": "SolutionFound", "grid": grid };
    }

    const collapse_pos = FnLib.Array1D.randomChoice(FnLib.Array2D.min(grid, e => {
        return FnLib.isArray(e) ? Infinity : FnLib.Bit.count(e);
    }, true).indexes);

    for (const option of FnLib.Array1D.shuffle(FnLib.Bit.indexes(grid[collapse_pos.y][collapse_pos.x]))) {
        grid[collapse_pos.y][collapse_pos.x] = [option];
        solve(grid);
        grid[collapse_pos.y][collapse_pos.x] = null;
    }
}