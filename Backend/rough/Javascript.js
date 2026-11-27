// const fs = require('fs');
// // sincronous file write
// fs.writeFileSync('output.txt', 'Hello, World! This is a test file created using Node.js fs module.');

// // Asynchronous file write
// fs.writeFile('output_async.txt', 'Hello, World! This is a test file created using Node.js fs module asynchronously.', (err) => {
//     if (err) throw err;
//     console.log('Asynchronous file write completed.');
// });

// const arr = [20, 30, 40]
// console.log(arr.splice(0, 0, 10), arr)// insert element by moving them 
// console.log(arr.splice(0, 1, 15), arr)// replace remove one eliment add the given element in given index
// console.log(arr.splice(1, 5), arr)


const fs = require('fs');
fs.writeFile("std.txt", "hello my name Laxmi", (err) => {
    if(err){
        console.log(`erros : ${err}`);
        return;
    }

    console.log("File created succesfully !");
})


fs.readFile("std.txt", "utf8", (err, data) => {
    if(err){
        console.log(`errors : ${err}`);
        return;
    }

    console.log(data);
})