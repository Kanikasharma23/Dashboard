// event-loop-demo.js
console.log("Start");
// setTimeout -> Macrotask Queue
setTimeout(() => {
    console.log("setTimeout Callback");
}, 0);

// Promise -> Microtask Queue
Promise.resolve().then(() => {
    console.log("Promise Callback");
});

// queueMicrotask -> Microtask Queue
queueMicrotask(() => {
    console.log("queueMicrotask Callback");
});

console.log("End");