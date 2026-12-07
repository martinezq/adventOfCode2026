const R = require('ramda');
const U = require('./utils');

const pattern = 'roygbv'.split('');

U.runWrapper(parse, run, {
    hideRaw: true,
    hideParsed: false
});

// --------------------------------------------

function parse(lines) {
    return lines[0].split('');
}

// --------------------------------------------


function calcDistanceMatrix() {
    const matrix = {};
    for (let i = 0; i < pattern.length; i++) {
        matrix[pattern[i]] = {};
        for (let j = 0; j < pattern.length; j++) {
            let dist = 0;
            let pos = i;
            while (pattern[pos % pattern.length] !== pattern[j]) {
                pos++;
                dist++;
            }
            if (dist === 0) dist = pattern.length;
            matrix[pattern[i]][pattern[j]] = dist;
        }
    }
    return matrix;
}

function run(data) {

    let pos = 0;
    
    const distM = calcDistanceMatrix();

    for (let i = 0; i < data.length; i++) {
        const current = pattern[pos % pattern.length];
        
        let target = null;
        let best = 0;
        let bestI = 0;
        
        for (let j = 0; j < data.length; j++) {
            const candidate = data[j];

            if (!candidate) continue;

            const dist = distM[current][candidate];

            if (dist > best) {
                best = dist;
                target = candidate;
                bestI = j;
            }
        }

        pos += best;

        data[bestI] = null;

        // console.log(data);
        
        // console.log(target, bestI);
    

    
    }

     return pos;
}

