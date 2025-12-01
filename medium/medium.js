/**
 * JavaScript Challenge MEDIUM
 */

// Create a functon called sharePizza
function sharePizza(slicePizza, numberOfPeople) {
    // x will be the number of slices in a pizza
    let x = slicePizza;

    // y will be the number of people
    let y = numberOfPeople;

    // splitAmount will be how many slices each person will get
    // Use Math.round to round down trialing numbers. But this removes the decimals, so...
    //  To add back the decimal, move the decimal place by multiplying by 100 (to the 100s place), so that it holds/save the last 2 trailing numbers.
    // Then divide by 100 to move the decial place back.
    let splitAmount = Math.round((x / y) * 100) / 100;

    // Return a template literal string that says how many slices each person gets
    return `Each person gets ${splitAmount} slices of pizza; from our ${x} slice pizza`;
}



console.log(sharePizza(8, 2)); 
// Output: Each person gets 4 slices of pizza; from our 8 slice pizza

console.log(sharePizza(8, 3)); 
// Output: Each person gets 2.67 slices of pizza; from our 8 slice pizza

console.log(sharePizza(21, 20));
// Output: Each person gets 1.05 slices of pizza; from our 21 slice pizza
 
 console.log(sharePizza(10, 3)); 
// Output:Each person gets 3.33 slices of pizza; from our 10 slice pizza


