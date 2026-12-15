class Solution {
    groupAnagrams(strs: string[]): string[][] {
        if (strs.length === 0) {
            return []
        }

        const anagrams = new Map<string, string[]>()
        const baseChar = "a".charCodeAt(0)

        for (const s of strs) {
            const chars = new Array<number>(26).fill(0)

            for (let i = 0; i < s.length; i++) {
                chars[s.charCodeAt(i) - baseChar]++
            }

            const key = chars.join(",")
            const group = anagrams.get(key)

            if (group) {
                group.push(s)
            } else {
                anagrams.set(key, [s])
            }
        }

        return Array.from(anagrams.values())
    }
}

export default Solution