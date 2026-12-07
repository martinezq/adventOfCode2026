const R = require('ramda');
const U = require('./utils');

U.runWrapper(parse, run, {
    hideRaw: true,
    hideParsed: false
});

// --------------------------------------------

function parse(lines) {
    return lines.map(x => x);
}

// --------------------------------------------

function run(data) {

    // U.log('Hello');

    const groups = R.groupBy(x => x, data);
    const counts = R.map(R.length, groups);
    
    const groupList = R.toPairs(counts);
    const orderedGroupList = R.sort((a, b) => b[1] - a[1], groupList);

    const top3 = R.takeLast(3, orderedGroupList).map(x => Number(x[0]));
    const result = R.reduce(R.multiply, 1, top3);

    return result;
}

