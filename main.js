import HashMap from './hash-map.js';

const test = new HashMap();
test.set('apple', 'red');
test.set('banana', 'yellow');
test.set('carrot', 'orange');
test.set('dog', 'brown');
test.set('elephant', 'gray');
test.set('frog', 'green');
test.set('grape', 'purple');
test.set('hat', 'black');
test.set('ice cream', 'white');
test.set('jacket', 'blue');
test.set('kite', 'pink');
test.set('lion', 'golden');

test.printMap();
test.set('moon', 'silver');
test.printMap();

test.set('appdle', 'red');
test.set('banaana', 'yellow');
test.set('carfrot', 'orange');
test.set('doag', 'brown');
test.set('eleaphant', 'gray');
test.set('ffrog', 'green');
test.set('graape', 'purple');
test.set('haft', 'black');
test.set('iace cream', 'white');
test.set('jackfet', 'blue');
test.set('kiate', 'pink');
test.set('liaon', 'golden');
test.printMap();
