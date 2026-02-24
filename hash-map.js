export default class HashMap {
	constructor(loadfactor = 0.75, capacity = 16) {
		this.loadFactor = loadfactor;
		this.capacity = capacity;
		this.size = 0;
		this.buckets = Array.from({ length: capacity }, () => []);
	}

	hash(key) {
		let hashCode = 0;

		const primeNumber = 31;
		for (let i = 0; i < key.length; i++) {
			hashCode = primeNumber * hashCode + key.charCodeAt(i);
		}

		return hashCode;
	}
	// helper to normalize hash
	_getIndex(key) {
		let index = this.hash(key) % this.capacity;
		if (index < 0) index += this.capacity;
		return index;
	}

	set(key, value) {
		const index = this._getIndex(key);
		const bucket = this.buckets[index];
		// updating
		for (let entry of bucket) {
			if (entry.key === key) {
				entry.value = value;
				return;
			}
		}
		// new entry
		bucket.push({ key, value });
		this.size++;

		// if (size / this.capacity > this.loadFactor) {
		// }
	}
	get(key) {
		const index = this._getIndex(key);
		const bucket = this.buckets[index];
		for (let entry of bucket) {
			if (entry.key === key) {
				return entry.value;
			}
		}
		return null;
	}
	printMap() {
		for (let i = 0; i < this.buckets.length; i++) {
			console.log(`Bucket${i}: `, this.buckets[i]);
		}
	}
}
