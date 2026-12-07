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
    
    const max = matrix.length;
    
    for (let s = 1; s < max; s++) {                     // 4
        const rmax = s;
        
        for (let r = 0; r < rmax; r++) {                // 1
            // console.log(`s: ${s}, r: ${r}`)
            
            const c1 = { x,                 y };                // 1,   0
            const c2 = { x: c1.x + s - r,   y: c1.y + r };      // 4,   1
            const c3 = { x: c2.x - r,       y: c2.y + s - r };  // 3,   4
            const c4 = { x: c3.x - s + r,   y: c3.y - r };      // 0,   3

            if (c1.x < 0 || c1.y < 0 || c2.x < 0 || c2.y < 0 || c3.x < 0 || c3.y < 0 || c4.x < 0 || c4.y < 0) continue;
            if (c1.x >= matrix[0].length || c1.y >= matrix.length || c2.x >= matrix[0].length || c2.y >= matrix.length || c3.x >= matrix[0].length || c3.y >= matrix.length || c4.x >= matrix[0].length || c4.y >= matrix.length) continue;

            // console.log(`Checking square with corners: c1(${c1.x},${c1.y}), c2(${c2.x},${c2.y}), c3(${c3.x},${c3.y}), c4(${c4.x},${c4.y})`)

            const b1 = (matrix[c1.y][c1.x] === '#');
            const b2 = (matrix[c2.y][c2.x] === '#');
            const b3 = (matrix[c3.y][c3.x] === '#');
            const b4 = (matrix[c4.y][c4.x] === '#');

            if (b1 && b2 && b3 && b4) {
                console.log(`Found square with corners: c1(${c1.x},${c1.y}), c2(${c2.x},${c2.y}), c3(${c3.x},${c3.y}), c4(${c4.x},${c4.y})`)
                console.log(`Length = ${s}, Rotation = ${r}`);
                count++;
            }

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