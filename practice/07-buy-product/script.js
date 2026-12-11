// Task 7: buyProduct (Medium)
// Write a function that can fulfill or reject a promise.
//
// - Write buyProduct(product). It returns a new Promise.
// - After 100 ms: if product.inStock is true, fulfill with "Bought " and the name. Otherwise reject with new Error(name + " is out of stock").
// - Call it for both products. Log the value in then and "Error: " and the message in catch.
//
// Expected result:
// Bought Keyboard
// Error: Mouse is out of stock

const keyboard = { name: "Keyboard", inStock: true };
const mouse = { name: "Mouse", inStock: false };

// your code
function buyProduct(product) {
    return new Promise((res, rej) => {
        // setTimeout(()=> res(), 100);
        if (product.inStock){
            setTimeout(() => res(`Bought ${product.name}`),100);

        } else {
            setTimeout(() => rej(new Error (`Error:  ${product.name} is out of stock`)),100);

        }

    });
}
buyProduct(keyboard).then(console.log).catch(console.log);
buyProduct(mouse).then(console.log).catch(console.log);
