class Solution {
    longestCommonPrefix(strs: string[]): string {
        const n = strs.length

        if (n === 0) {
            return ""
        }

        const prefix = strs[0]

        for (let i = 0; i < strs[0].length; i++) {
            for (let j = 1; j < n; j++) {
                if (i === strs[j].length || prefix[i] !== strs[j][i]) {
                    return prefix.slice(0, i)
                }
            }
        }

        return prefix
    }
}

export default Solution