class Solution {
    topKFrequent(nums: number[], k: number): number[] {
        if (nums.length === 0) return []

        const frequencies = new Map<number, number>()

        for (const n of nums) {
            frequencies.set(n, (frequencies.get(n) ?? 0) + 1)
        }

        const buckets: number[][] = Array.from({length: nums.length + 1}, () => [])

        for (const [nums, count] of frequencies.entries()) {
            buckets[count].push(nums)
        }

        const result: number[] = []
        for (let count = buckets.length - 1; count >= 1 && result.length < k; count--) {
            for (const num of buckets[count]) {
                result.push(num)
                if (result.length === k) break
            }
        }

        return result
    }
}

export default Solution