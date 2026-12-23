class MyHashMap {
    private readonly size = 769
    private buckets: [number, number][][]

    constructor() {
        this.buckets = Array.from({ length: this.size }, () => [])
    }

    private hash(key: number): number {
        return Math.abs(key) % this.size
    }

    put(key: number, value: number): void {
        const bucket = this.buckets[this.hash(key)]

        for (const pair of bucket) {
            if (pair[0] === key) {
                pair[1] = value
                return
            }
        }

        bucket.push([key, value])
    }

    get(key: number): number {
        const bucket = this.buckets[this.hash(key)]

        for (const [k, v] of bucket) {
            if (k === key) return v
        }
        return -1
    }

    remove(key: number): void {
        const bucket = this.buckets[this.hash(key)]

        for (let i = 0; i < bucket.length; i++) {
            if (bucket[i][0] === key) {
                bucket.splice(i, 1)
                return
            }
        }
    }
}

export default MyHashMap