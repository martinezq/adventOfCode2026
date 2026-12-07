const R = require('ramda');
const U = require('./utils');

U.runWrapper(parse, run, {
    hideRaw: true,
    hideParsed: false
});

// --------------------------------------------

function parse(lines) {
    return lines.map(x => x.split(''));
}

// --------------------------------------------

function countSquares(matrix, x, y) {
    let count = 0;
    
    const max = Math.min(matrix.length - y, matrix[y].length - x);
    
    for (let s = 1; s < max; s++) {
        const c1 = (matrix[y][x] === '#');
        const c2 = (matrix[y][x + s] === '#');
        const c3 = (matrix[y + s][x] === '#');
        const c4 = (matrix[y + s][x + s] === '#');

        if (c1 && c2 && c3 && c4) {
            // console.log(`Square found at: (${x}, ${y}), (${x + s}, ${y + s})`)
            count++;
        }
    }

    return count;
}

function run(data) {

    let result = 0;

    for (let y = 0; y < data.length; y++) {
        for (let x = 0; x < data[y].length; x++) {
            if (data[y][x] !== '#') continue;

            const squares = countSquares(data, x, y);

            // console.log(`x: ${x}, y: ${y}, squares: ${squares}`)

            result += squares;
        }
    }

    return result;
}

