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
    // Prompt the user to enter an exercise while storing the input in the variable
    let exercise = prompt("Enter today's exercise:"); 

    // Returns a new function
    return function() { 
        // Log the input as 'Today's exercise: running'
        console.log(`Today's exercise: ${exercise}`); 
    }
}

//Calls the outer function, store the user answer in exericis, and returns inner function. 
// Inner is not stored iin dailyExercise.
const dailyExercise = exerciseOfTheDay(); 

// Calls inner function
dailyExercise();

