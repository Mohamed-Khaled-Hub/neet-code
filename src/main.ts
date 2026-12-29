import Solution from "./problems/encodeAndDecodeStrings"

const strs = ["Hello","World"]

const solution = new Solution()

const encoded = solution.encode(strs)

console.log(encoded)
console.log(solution.decode(encoded))
