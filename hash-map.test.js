import Hashmap from './hash-map';

describe('HashMap', () => {
	let map;
	beforeEach(() => {
		map = new Hashmap();
	});
	describe('set() and get()', () => {
		test('set(key,value) and get(key)', () => {
			map.set('frog', 'green');
			expect(map.get('frog')).toMatch('green');
		});
		test('get() if null ', () => {
			expect(map.get('notInMap')).toBeNull;
		});
		test('get() when two key/value pairs share same bucket', () => {
			map.set('lion', 'golden');
			map.set('dog', 'brown');
			expect(map.get('dog')).toMatch('brown');
			//expect(map.get('lion')).toMatch('golden');
		});
	});
});
