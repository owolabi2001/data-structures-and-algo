function lengthOfLongestSubstring(s) {
    let map = new Map();
    let uniqueSubStringIndexStart = 0;
    let uniquesSubStringIndexEnd = 0;
    let longestSubStringLength = 0;
    for (let i = 0; i < s.length; i++) {
        console.log(`Processing character: ${s[i]}, index: ${i}`);
        console.log(`Current map state: ${JSON.stringify(Array.from(map.entries()))}`);
        console.log(`Current uniqueSubStringIndexStart: ${uniqueSubStringIndexStart}, uniquesSubStringIndexEnd: ${uniquesSubStringIndexEnd}`);
        if (map.has(s[i])) {
            console.log('True');
            uniqueSubStringIndexStart = i;
            uniquesSubStringIndexEnd = i;
        }
        else {
            console.log('False');
            map.set(s[i], i);
            uniquesSubStringIndexEnd = i;
            console.log('*******************', uniquesSubStringIndexEnd);
        }
        console.log(`Updated uniqueSubStringIndexStart: ${uniqueSubStringIndexStart}, uniquesSubStringIndexEnd: ${uniquesSubStringIndexEnd}`);
        console.log('---');
        console.log('---');
        longestSubStringLength = Math.max(longestSubStringLength, uniquesSubStringIndexEnd - uniqueSubStringIndexStart + 1);
    }
    return longestSubStringLength;
}
;
console.log(lengthOfLongestSubstring("abcabcbb")); // Output: 3
export {};
//# sourceMappingURL=index.js.map