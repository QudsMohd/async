// Task 3: usePromise (Easy)
// Show the user when the promise is fulfilled.
//
// - loadUser() returns a promise. You do not need to change it.
// - Log "Loading...".
// - When the user arrives, log "User: " and the name. Use then.
//
// Expected result:
// Loading...
// User: Aisha

function loadUser() {
  return new Promise((resolve, reject) => {
    setTimeout(() => reject(new Error("Error")), 300);
    
  });
}

// your code
loadUser().then((v) => console.log(v)).catch((e) => console.log(e)).finally(() => console.log("Done"))
