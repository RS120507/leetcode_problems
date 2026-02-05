
// sliding window 
var longestSubstring = function(s, k) {
    let result = 0;


    for (let targetUnique = 1; targetUnique <= 26; targetUnique++) {
        let start = 0, end = 0;
        let freq = {};
        let unique = 0;
        let countAtLeastK = 0;

        while (end < s.length) {
            let ch = s[end];
            freq[ch] = (freq[ch] || 0) + 1;

            if (freq[ch] === 1) unique++;           // new unique character
            if (freq[ch] === k) countAtLeastK++;    // reached k frequency

            // Shrink window if unique > targetUnique
            while (unique > targetUnique) {
                let leftChar = s[start];
                if (freq[leftChar] === k) countAtLeastK--;
                freq[leftChar]--;
                if (freq[leftChar] === 0) unique--;
                start++;
            }

            // Update result if valid window
            if (unique === countAtLeastK) {
                result = Math.max(result, end - start + 1);
            }

            end++;
        }
    }

    return result;
};
console.log(longestSubstring(("aaabb"),(3)));
console.log(longestSubstring(("ababbc"),(2)));
console.log(longestSubstring(("abc"),(2)));
console.log(longestSubstring(("abbbaaaaaggbbc"),(4)));





// let longestSubstring = function (str, k) {

//     if (str.length < k) return 0;

//     // Frequency 
//     let fre = {}
//     for (let j = 0; j < str.length; j++) {
//         let item = str[j];
//         if (fre[item]) {
//             fre[item]++;
//         } else {
//             fre[item] = 1
//         }

//     }
  
//     let keys = Object.keys(fre); // object ke keys
//     // console.log(keys);
    
//     for (let i = 0; i < keys.length; i++) {
//         let ch = keys[i];
//         // console.log(ch);
        
//         if (fre[ch] < k) {
//             // String split and check each part
//             let parts = str.split(ch);
        
            
//             let maxLen = 0;
//             for (let j = 0; j < parts.length; j++) {
                
//                 maxLen = Math.max(maxLen, longestSubstring(parts[j], k));
//             }

//             return maxLen;
//         }
//     }

//     return str.length;
// };



// console.log(longestSubstring(("aaabb"),(3)));
// console.log(longestSubstring(("ababbc"),(2)));
// console.log(longestSubstring(("abc"),(2)));
// console.log(longestSubstring(("abbbaaaaaggbbc"),(4)));//5 output 
// // console.log(longestSubstring(("abbabbbcc"),(3)));