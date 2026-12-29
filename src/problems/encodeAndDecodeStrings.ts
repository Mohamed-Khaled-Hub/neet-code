class Solution {
    encode(strs: string[]): string {
        const parts: string[] = []

        for (const s of strs) {
            parts.push(`${s.length}#${s}`)
        }

        return parts.join("")
    }

    decode(str: string): string[] {
        const result: string[] = []
        let i = 0

        while (i < str.length) {
            let j = i

            while (str[j] !== "#") {
                j++
            }

            const length = Number(str.slice(i, j))

            i = j + 1

            result.push(str.slice(i, i + length))

            i += length
        }

        return result
    }
}

export default Solution