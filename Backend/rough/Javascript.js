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