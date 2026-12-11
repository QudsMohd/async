// Task 2: steps (Easy)
// Run steps one after another with timers.
//
// - Log "Step 1" at once.
// - After 100 ms log "Step 2".
// - After another 100 ms log "Step 3".
// - After another 100 ms log "Done".
// - Put every next timer inside the callback of the previous one.
//
// Expected result:
// Step 1
// Step 2
// Step 3
// Done

// your code
setTimeout(()=> console.log('Step 1'))
setTimeout(() => {
    console.log("step 2")

},100)
setTimeout(() => {
    console.log("step 3")

},200)
setTimeout(() => {
    console.log("Done")

},1001)

setInterval(() =>{
    console.log("hello")

},1000 )

