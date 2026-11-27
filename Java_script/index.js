console.log("Hello, World!");

// Arrow functions 

const msg = () => {
    return "Hello from arrow function!";
}

let val = msg();

console.log(msg , val);

const Name = (val, name) => {;
    return `${name}, ${val}`;
};

console.log(Name(msg(), "John Doe"));


// passing a function as a parameter 

const num = 20;

const add = (num1, num2) => {
    return num1 + num2;
}


const num1 = (num) => {
    return num%2 == 0? num/2 : num*3 + 1;
}

const num2 = num => {
    return num%3 == 0? num/3 : num*2 + 1;
}

console.log(add(num1(num), num2(num)));

// Create an arrow function fullName(first, last) that returns:

const fullName = (first, last) => {
    return `${first} ${last}`;
}

console.log(fullName("laxmikant", "sangolagi"));

//Arrow Functions with Arrays

const numbers = [10, 20, 30];

numbers.forEach(num =>{
    console.log(num);
});

// we can also use arrow functions to create a function that doubles a number:

const dig = num1 => `laxmikant sangolagi ${num1*2}`;

console.log(dig(10));


// 