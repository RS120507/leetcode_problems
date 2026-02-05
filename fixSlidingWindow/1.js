// function lengthOfLongestSubstring(s) {
//     let start = 0;           // window start
//     let maxLen = 0;
//     let set = new Set();     // window ke characters store karne ke liye

//     for (let end = 0; end < s.length; end++) {
//         let ch = s[end];

//         // agar character duplicate hai → window ko shrink karo
//         while (set.has(ch)) {
//             set.delete(s[start]);
//             start++;
//         }

//         // current character add karo
//         set.add(ch);

//         // window size update karo
//         maxLen = Math.max(maxLen, end - start + 1);
//     }

//     return maxLen;
// }

// console.log(lengthOfLongestSubstring("ababbaaaaaaaaaaaaaaaaacktumkbb")); // Output: 2





// let arr = [1, 2, 3, 4, 5, 1, 1, 1, 1, 1, 1, 12, 2, 2, 2, 2, 2, 2];
// let set = new Set(arr);
// console.log(set.size);


// let arra = [1, 2, 3, 4, 5, 1, 1, 1, 1, 1, 1, 12, 2, 2, 2, 2, 2, 2];
// let map = new Map();

// for(let num of arr){
//     map.set
// }

// console.log(map);

// let array = [1, 2, 3, 4, 5, 1, 1, 1, 1, 1, 1, 12, 2, 2, 2, 2, 2, 2];
// let map = new Map();

// for (let num of arr) {
//     map.set(num, (map.get(num) || 0) + 1);

//     // map.set()
// }

// console.log(map);



const a=0;
// a=70;
console.log(a);


