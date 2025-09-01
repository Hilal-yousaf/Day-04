// Task 5: Write a program to print numbers from 1 to 5 using a do...while loop.

let N = 1;

do {
    console.log(N);

    N++;
    
} while (N<=5);






// Task 06 : Write a program to calculate the factorial of a number using a do...while loop.


let number = 5;

let factorial = 1;
let m = 1; 

do {

    factorial *= m ;
    m++ ;
    
} while ( m <= number);

console.log (`Number is ${factorial}`);
