// Write a Node.js program using the events module to create an event 
// emitter, define three events (start, process, end) that print messages to 
// the console, and fire all three events in order
const EventEmitter=require('events');
const ee=new EventEmitter();
ee.on('start',()=>{
    console.log('Process started');
});
ee.on('process',()=>{
    console.log('Processing data');
}); 
ee.on('end',()=>{
    console.log('Process ended');
});
ee.emit('start');
ee.emit('process');
ee.emit('end');