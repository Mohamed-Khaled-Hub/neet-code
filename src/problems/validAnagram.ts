class Solution {
    isAnagram(s: string, t: string): boolean {
        if (s.length !== t.length) {
            return false
        }

        const letters = new Array<number>(26).fill(0)
        const aCharCode = "a".charCodeAt(0)

        for (let i = 0; i < s.length; i++) {
            letters[s.charCodeAt(i) - aCharCode]++
            letters[t.charCodeAt(i) - aCharCode]--
        }

        for (let l = 0; l < letters.length; l++) {
            if (letters[l] !== 0) {
                return false
            }
        }

        return true
    }
}

export default Solution