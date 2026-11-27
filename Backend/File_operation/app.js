const fs = require('fs');

// replace the text which is exist at initial and tehn write the current info .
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

// insert text without replacing existing info .
fs.appendFile("std.txt", "I am learning nodejs now", (err) => {
    if(err){
        console.log(`error : ${err}`);
        return;
    }

    console.log("inserted succefully");
})


fs.unlink("std.txt", (err) => {
    if(err){
        console.log(`errors : ${err}`);
        return;
    }

    console.log("File deleted successfully")
})

// Synchronous vs Asynchronous File Operations .

// syncronisation works with blocking => it eicute each line or block of code one by one 
fs.writeFileSync("std.txt", "Hello Likhi <3")
console.log("First");
const val = fs.readFileSync("std.txt", "utf8")
console.log(val);
console.log("Third");

// operations on folders 
const fs = require('fs');

fs.mkdir("abc", (err) =>{
    if(err){
        console.log(err);
        return;
    }

    console.log("created !");
})

fs.readdir("abc", (err, data) => {
    if(err){
        console.log("error !");
        return;
    }

    if(data.length == 0){
        console.log("empty !");
        return;
    }

    console.log(data);
})

fs.rm("abc", {recursive : true, force: true}, (err) => {
    if(err){
        console.log(err);
        return;
    }

    console.log("deleted succusfully !");
})