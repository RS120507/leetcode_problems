
// let findLHS = function (nums) {
//     let frec = {};
//     for (let i = 0; i < nums.length; i++) {
//         let item = nums[i];

//         if (frec[item]) {
//             frec[item]++;
//         } else {
//             frec[item] = 1;
//         }
//     }

//     let max = 0;
//     for (let key in frec) {

//         let numKey = Number(key);
//         let nextKey = numKey + 1;

//         if (frec[nextKey] !== undefined) {
//             if (frec[numKey] + frec[nextKey] > max) {
//                 max = frec[numKey] + frec[nextKey];
//             }
//         }
//     }

//     return max;
// };

// console.log(findLHS([1, 3, 2, 2, 5, 2, 3, 7]));
// console.log(findLHS([1, 2, 3, 4]));
// console.log(findLHS([1, 1, 1, 1]));
// console.log(findLHS([1, 1, 2, 2, 3, 3, 3, 7, 7, 7, 8, 8, 8, 8, 2, 2, 2, 2, 2, 2, 2, 2]));






/**
//  * @param {number[]} nums
//  * @return {number}
//  */
var findLHS = function(nums) {
    let ans = 0;

    nums.sort((a, b) => a - b);
    let start = 0;
    // console.log(nums);
    for(let end = 0; end < nums.length; end++) {
        // console.log(start, end);
        while (nums[end] - nums[start] > 1) {
            start++;
        }

        if(nums[end] - nums[start] === 1) {
            ans = Math.max(ans, end - start + 1);
        }
    }
    return ans;
};


console.log(findLHS([1, 3, 2, 2, 5, 2, 3, 7]));
console.log(findLHS([1, 2, 3, 4]));
console.log(findLHS([1, 1, 1, 1]));
console.log(findLHS([1, 1, 2, 2, 3, 3, 3, 7, 7, 7, 8, 8, 8, 8, 2, 2, 2, 2, 2, 2, 2, 2]));


