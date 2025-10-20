/**
 * Final Practice Unit 0
 * Sasha Pershanina
 * October 20, 2025
 */

/**
 * Values, Data Types, and Operations
 * 
 * Declare a readline to prompt user
 */

const readline = require('readline-sync');

/**
 * Creating and Using Objects
 * 
 * THe object represents a user. I declare it and initialize it with several properties, 
 * such as name and location. 
 */

let currentUser = {
    name: "Sasha",
    age: 26,
    location: "Philadelphia",
    currentStreak: 0
}

/**
 * Creating and Using Objects
 * 
 * THe object represents a type of exercise. I declare it and initialize it with several properties, 
 * such as name and target muscle group. 
 */

const exerciseDeadBugs = {
    name: "dead bugs",
    targetMuscleGroup: "abs",
    targetRepsRange: "8-10",
    targetSetsRange: "3-5"
};

console.log("Example exercise of dead bugs: ");
console.log(exerciseDeadBugs);

/**
 * Building Arrays
 * 
 * The array represents a log of one exercise. I declare it using the [] notation.
 */

let exerciseLogged = [
    exerciseDeadBugs,
    8, // reps
    3, // sets
    0, // weight
    3, // difficulty, 1-5 with 5 being the most difficult
    "2025-09-14" // date completed
];

console.log("Example of a logged exercise: ");
console.log(exerciseLogged);

/**
 * Building Arrays
 * Using Arrays
 * 
 * I declare and initialize an empty array to represent the log exercise using [] notation.
 * I use the .push() method to modify the array by adding an element to the end of the array. 
 */

let log = [];
log.push(exerciseLogged);
console.log(log);

/**
 * Building Arrays
 * 
 * An array of dates I created using [] notation to assist in tracking the streak
 */

let datesExercised = [
    "2025-09-13",
    "2025-09-14",
    "2025-09-16"
];

/**
 * Building Arrays
 * 
 * An array of encouraging messages.
 */

let encouragingMessages = [
    "get back on the horse!", 
    "you got this!",
    "you are so close to achieving your fitness goals!"
];

console.log(encouragingMessages);



let exerciseTodayAnswer = readline.question("Did you exercise today? Answer true or false.");
let exerciseToday;

if (exerciseTodayAnswer === "true") {
    exerciseToday = true;
}
else {
    exerciseToday = false;
}

/**
 * Values, Data Types, and Operations
 * Control Structures and Logic
 * Working with Loops
 * Building Arrays
 * Working with Arrays
 * Stringing Characters Together
 * Creating and Using Objects
 * 
 * This next chunk of code attempts to assist the user in logging an exercise through question prompts.
 * It uses something from each module of Unit 0. 
 * 
 * if exercise = true
 *  logAnotherExercise = true
 *  while logAnotherExercise === true
 *      prompt user for needed exercise info
 *      package info into and array and push to end of log
 *      prompt user for change in logAnotherExercise
 *      if true
 *          repeat prompting and pushing steps
 *      else
 *          end prompting
 * else
 *  display encouraging message and use their name
 */

if (exerciseToday) {
    console.log("Let's log your exercises.");
    let logAnotherExercise = true;
    while (logAnotherExercise === true) {
        let exerciseAnswer = readline.question("Which exercise did you do? ");
        let repsAnswer = readline.questionInt("How many reps? ");
        let setsAnswer = readline.questionInt("How many sets? ");
        let weightAnswer = readline.questionInt("Which weights did you use? Specify total. ");
        let difficultyAnswer = readline.questionInt("From 1-5, how hard did you find this exercise? ");
        let dateAnswer = readline.question("When did you perform this exercise? Use yyyy-mm-dd format. ");

        // say we find which exercise (object) this user performed using the name of the exercise they provided

        log.push([exerciseAnswer, repsAnswer, setsAnswer, weightAnswer, difficultyAnswer, dateAnswer]);
        datesExercised.push(dateAnswer);

        let logAnotherExerciseAnswer = readline.question("Do you wish to log another exercise? Answer true or false. ");

        if (logAnotherExerciseAnswer !== "true") {
            logAnotherExercise = false;
        };

    }
}

else {
    console.log(`${currentUser.name}, ${encouragingMessages[0]}`);
};

/** Display log to compare */

console.log("Exercise log: ");
console.log(log);

