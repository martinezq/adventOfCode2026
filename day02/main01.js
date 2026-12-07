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

function run(data) {

    let pos = 0;
    
    for (let i = 0; i < data.length; i++) {
        pos++;
        while (pattern[pos % pattern.length] !== data[i]) {
            pos++;
        }

        console.log(pos);
    }

    const result = pos

    return result;
}

