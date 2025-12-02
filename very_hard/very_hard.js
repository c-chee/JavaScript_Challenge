/**
 * JavaScript Challenge VERY HARD
 * - Object prototype chain and prototypal inheritance exercise
 */

class Person{
    // Constructor that takes in name, job, and age
    constructor(name, job, age){
        this.name = name;
        this.job = job;
        this.age = age;
    }

    // Exercse Method that logs an exercise
    exercise(){
        console.log(`Running is alright.`);
    }

    // fechJob method that logs the persons name and job
    fetchJob(){
        console.log(`${this.name} is a ${this.job}.`);
    }
}

//Class that inherits the Person constructor
class Programmer extends Person{
    constructor(name, job, age, languages){
        super(name, job, age);
        // Language property that is passsed in. 
        // Use an array becasue there may be more than one language.
        this.languages = [...languages];
        // Busy is a boolea property and is set to true by default.
        this.busy = true;
    }

    // completeTask method that updates the busy to false when a task is completed.
    completeTask(){
        this.busy = false;
    }

    // acceptNewTask updates busy to true. 
    acceptNewTask(){
        this.busy = true;
    }

    // offerNewTask method, log whether or not the perosn is busy based on the busy status. 
    offerNewTask(){
        // If busy iis true, they are busy
        if (this.busy === true){
            console.log(`${this.name} can't accept any new tasks right now.`);
        }
        // Else if bust is false, they are not busy
        else {
            console.log(`${this.name} would  love to take on a new responsibility.`);
        }
    }

    // learnLangguages method add laguage to the languages array.
    learnLanguage(language){
        // add inputed language to laguages array thorugh push
        this.languages.push(language);
    }

    // listLanguages method lists all languages by returning the languages array.
    listLanguage(){
        return this.languages;
    }

}


// Provided code
const person1 = new Person("Harold", "Backend Engineer", 20);
const c1 = new Programmer("Liana", "DevOps", 35, ["HTML", "C#", "LUA"]);
const c2 = new Programmer("Edwin", "janitor", 55, ["HTML", "SASS", "Ruby"]);
const c3 = new Programmer("Manny", "SysOps", 31,[("HTML", "CSS", "JS", "R")]);
c1.learnLanguage("CSS");
c2.learnLanguage("C++");
c3.learnLanguage("JAVA");
console.log(c1.listLanguage());
console.log(c2.listLanguage());
console.log(c3.listLanguage());
console.log(person1);
console.log(c1);
console.log(c2);
console.log(c3);
person1.exercise();
person1.fetchJob();
