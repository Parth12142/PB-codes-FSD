//  Explain node js events with appropriate example with all event 
// methods
const EventEmitter=require('events');
const ee=new EventEmitter();
ee.on('event1',()=>{
    console.log('event1 is called');
});
ee.on('event1',()=>{
    console.log('event1 is called again');
});
// Print number of events associated with an emitter.
console.log(ee.listenerCount('event1'));
// Emit the event and see the callbacks getting executed.
ee.emit('event1');
// Remove one of the listeners & call remaining listners again.
ee.removeListener('event1',()=>{
    console.log('event1 is called again');
});
console.log(ee.listenerCount('event1'));