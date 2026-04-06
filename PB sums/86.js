// Write a Node.js program that uses the events module to do the 
// following:
// Fire an event "welcome" that prints "Welcome to Node.js" on the 
// console.
// Fire an event "time" that prints the current system time.
// Fire an event "bye" that prints "Goodbye!"
const EventEmitter=require('events');
const ee=new EventEmitter();
ee.on('welcome',()=>{
    console.log('Welcome to Node.js');
});
ee.on('time',()=>{
    let currentTime=new Date();
    console.log('Current Time: '+currentTime);
});
ee.on('bye',()=>{
    console.log('Goodbye!');
});
ee.emit('welcome');
ee.emit('time');
ee.emit('bye');