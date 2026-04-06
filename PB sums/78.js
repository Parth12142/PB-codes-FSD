// Write a node.js script using event handling to consider an errorneous 
// triangle to find area. Take fix values of all three sides. 
// (1) If any of the side is negative, then print the message “Sides must 
// be positive” using event handler. 
// (2) If perimeter of triangle is negative then print the message 
// “Perimeter must be positive” using event handler.
// (3) Both above messages must be printed in sequence.
const EventEmitter = require('events');
var ee = new EventEmitter();
ee.on('error', (message) => {
    console.error(message);
});

function calculateArea(a, b, c) {
    if (a <= 0 || b <= 0 || c <= 0) {
        ee.emit('error', 'Sides must be positive');
        return;
    }
    const perimeter = a + b + c;
    if (perimeter <= 0) {
        ee.emit('error', 'Perimeter must be positive');
        return;
    }
    const s = perimeter / 2;
    const area = Math.sqrt(s * (s - a) * (s - b) * (s - c));
    console.log(`Area of the triangle: ${area}`);
}
calculateArea(3, 4, 5); // Valid triangle
calculateArea(-3, 4, 5); // Invalid triangle with negative side