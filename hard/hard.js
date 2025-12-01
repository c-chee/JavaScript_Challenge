/**
 * JavaScript Challenge HARD
 * 
 */

function person() {
    /**
     * Private object: Personally Identifiable Information (PII)
     * - Has 2 properties, name and ssn.
     * - Properties cannot be accessed directly becauses its declared inside the function. Its within the fuction scope.
     * 
     * PII is the object. 
     * Object Literal {key-value pairs,}
     */
    const PII = { 
        // Name will be accessible but called thorugh a public function
        name: 'John',
        // Private Property: SSN is not accesible
        ssn: '123'
    }

    // Public function
    function getName(){
        // Grab and return the name when function is called w/in scope
        // Reference the object and then its key
        return PII.name;
    }

    // Return getName so that it can be accesed outside this functions scope
    return {
        getName
    };
}


const patient2 = person(); 


console.log(patient2.name); 
// Output: Undefined

console.log(patient2.ssn); 
// Output: Undefined

console.log(patient2.getName());
// Output: John
