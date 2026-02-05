


let longestSubstring = function (str, k) {
    // Frequency object banaye
    let fre = {};
    for (let j = 0; j < str.length; j++) {
        let item = str[j];
        if (fre[item]) {
            fre[item]++;
        } else {
            fre[item] = 1;
        }
    }

    // Maximum sum calculation
    let max = 0;
    let themp = 0;

    for (let ch in fre) {
        if (fre[ch] >= k) {
            max = max + fre[ch];
            if (max > themp) {
                themp = max;
            }
        } else {
            max = 0;
        }
    }

    return themp;
};
console.log(longestSubstring("aaabb", 3));      // 3
console.log(longestSubstring("ababbc", 2));     // 5
console.log(longestSubstring("abc", 2));        // 0
console.log(longestSubstring("abbbaaaaaggbbc", 4)); // 5






