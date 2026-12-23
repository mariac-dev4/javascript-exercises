const sumAll = function(a, b) {
 if(Number.isInteger(a) && Number.isInteger(b) && a > 0 && b > 0) {
        let small = (a < b) ? a : b;
        let big = (a > b) ? a : b;
        let sum = 0;
        for(small; small <= big; small++) {
            sum += small;
        }
        return sum;
    } else {
        return 'ERROR';
    }
};

// Do not edit below this line
module.exports = sumAll;
