let containsNearbyDuplicate = function (nums, k) {
    if (k === 0) return false;
    let wind = new Set();
    let r = false;
    for (let i = 0; i < Math.min(k,nums.length); i++) {
        if (wind.has(nums[i])) {
            return true;
        }
        wind.add(nums[i]);
    }


    // console.log(wind.size)

    for (let j = k; j < nums.length; j++) {

        if (wind.has(nums[j])) {
            return true;
        }
        let elementremove = nums[j - k];
        wind.delete(elementremove);

        let elementadd = nums[j];
        wind.add(elementadd);

    }
    return r;
}
console.log(containsNearbyDuplicate([1, 2, 3, 1, 2, 3], (2)));
console.log(containsNearbyDuplicate([1, 2, 3, 1], (3)));
console.log(containsNearbyDuplicate([1, 0, 1, 1], (1)));

// var containsNearbyDuplicate = function(nums, k) {
//     let window = new Set();

//     for (let i = 0; i < nums.length; i++) {
//         if (window.has(nums[i])) {
//             return true; // duplicate within distance k
//         }

//         window.add(nums[i]); // add current element

//         if (window.size > k) {
//             window.delete(nums[i - k]); // maintain window size
//         }
//     }

//     return false; // no duplicate found
// };


// console.log(containsNearbyDuplicate([1, 2, 3, 1, 2, 3], (2)));
// console.log(containsNearbyDuplicate([1, 2, 3, 1], (3)));
// console.log(containsNearbyDuplicate([1, 0, 1, 1], (1)));






