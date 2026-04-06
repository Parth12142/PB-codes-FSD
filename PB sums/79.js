// Write a node.js script to create two listeners for a common event call 
// their respective callbacks. Print number of events associated with an 
// emitter. Remove one of the listeners & call remaining listners again. 
// Print number of remaining listners also.
const EventEmitter = require('events');
const ee=new EventEmitter();

ee.on('event1',()=>{
    console.log('event1 is called');
});
ee.on('event1',()=>{
    console.log('event1 is called again');
});

console.log(ee.listenerCount('event1'));