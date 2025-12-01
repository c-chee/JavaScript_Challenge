/**
 * JavaScript Challenge EASY
 * 
 * Notes:
 * Closures - Happens when you define an inner funtion inside another function. 
 *          - The inner function uses variables from its outer function.
 *          - The inner function will be used after the outer is finished,.
 */



// Creates a funtion called exerciseOfTheDay
const exerciseOfTheDay = function() { 
    // Begining of the message to be sent...
    let message = "Today's exercise: ";

    // Returns a new function
    return function(exerciseInput) { 
        // Return the message for today exercise
        return message + exerciseInput;
    }
}

//Calls the outer function, store the message, and returns inner function. 
// Inner is not stored in dailyExercise.
const exercise = exerciseOfTheDay(); 

// Calls inner function, to then add in to the the message what todays exercise is.

console.log(exercise("Running")); 
// Output: Today's exercise: Running


  console.log(exercise("Swimming"));
// Output: Today's exercise: Swimming


  console.log(exercise("Dancing")); 
// Output: Today's exercise: Dancing


  console.log(exercise("Fencing")); 
// Output: Today's exercise: Fencing

