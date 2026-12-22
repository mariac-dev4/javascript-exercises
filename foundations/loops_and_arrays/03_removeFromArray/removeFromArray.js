const removeFromArray = function(arr, ...num) {
    for(const value of num) {
       arr = arr.filter(item => (item !== value))
    }
    return arr;
};

// Do not edit below this line
module.exports = removeFromArray;
