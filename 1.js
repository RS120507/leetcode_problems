// const person = {
//     firstName: "Reeti",
//     lastName: "Singh",
//     fullName: function() {
//         return this.firstName + " " + this.lastName;
//     }
// };

// // Accessing the function itself (without calling it)
// console.log(person.fullName); 
// // Output: [Function: fullName] or the function definition itself

// // Calling the function (with ())
// console.log(person.fullName()); 
// // Output: Reeti Singh





var findMax = function (nums, k) {
    let sum = 0;
    let max = 0;
    let window=[];

    for (let i = 0; i < k; i++) {
        sum = sum + nums[i];
        window.push(nums[i]);
    }
    max = sum;
    

    for (let i = k; i < nums.length; i++) {
        window=window.shift();
        window.push(nums[i]);
        if(new Set(window).length===k){
        sum = sum - nums[i - k];
        sum = sum + nums[i];
        max=Math.max(max,sum);
    }
     
    
}
return max;
}

console.log(findMax([1,5,4,2,9,9,9],(3)));

// findMaxAverage([1,12,-5,-6,50,3],(4))




// function areAllElementsDifferent(arr) {
//     console.log(new Set(arr));
    
//   return new Set(arr).size === arr.length;

// }

// // Example
// console.log(areAllElementsDifferent([1, 2, 3, 4])); // true
// console.log(areAllElementsDifferent([1, 2, 3, 2])); // false

