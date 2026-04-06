//  Create an event emitter instance and register a couple of callbacks.
const EventEmitter=require('events');
const ee=new EventEmitter();
ee.on('event1',()=>{
    console.log('event1 is called');
});
ee.on('event1',()=>{
    console.log('event1 is called again');
}); 
// Emit the event and see the callbacks getting executed.
ee.emit('event1');
