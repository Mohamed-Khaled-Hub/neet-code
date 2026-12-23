class MyHashSet {
    private readonly size = 769
    private buckets: number[][]

    constructor() {
        this.buckets = Array.from({ length: this.size }, () => [])
    }

    private hash(key: number): number {
        return Math.abs(key) % this.size
    }

    add(key: number): void {
        const bucket = this.buckets[this.hash(key)]

        if (!bucket.includes(key)) {
            bucket.push(key)
        }
    }

    remove(key: number): void {
        const bucket = this.buckets[this.hash(key)]
        const idx = bucket.indexOf(key)

        if (idx !== -1) {
            bucket.splice(idx, 1)
        }
    }

    contains(key: number): boolean {
        const bucket = this.buckets[this.hash(key)]

        return bucket.includes(key)
    }
}

export default MyHashSet