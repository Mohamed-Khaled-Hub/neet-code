import Solution from "./problems/topKFrequentElements"

const arrOne = [1,2,2,3,3,3]
const kOne = 2

const arrTwo = [7,7]
const kTwo = 1

const solution = new Solution()

console.log(solution.topKFrequent(arrOne, kOne))
console.log(solution.topKFrequent(arrTwo, kTwo))
