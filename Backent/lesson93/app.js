// const fs =require("node: fs") // common js module
// const fsp =require("node:fs/promises") // only promise base 
const path = require("node:path")
const os = require("node:os")


// console.log("1");


// fs.writeFileSync("Hello.txt","Hii i am diwkar") // creating the file by syn way
// console.log("data write ho gaya");

// callback-based asynchronous

// fs.writeFile("hello.txt","This is collback-based asynchronous method",(err) => {
//     if(err){
//         console.log("Bhai error aa gaya");
//     }
//     console.log("data write go gaya");
// },
// );

async function writeFile(params) {
    try{
        const data = await fsp.writeFile(
            "hello.txt",
            "Hii This is from promise based fsp",
        );
        console.log("code run ho gaya");
    }catch(error){


    }
}
// writeFile()



async function readFile(params) {
    try{
        console.log(data);
    }
    catch(error){
        console.log(error.massage);
    }
    
}
// readFile();
// console.log("2");


let student ={
    name: "diwakar",
    age: 29,
    gender:"male",
};
// const fsp =require("node:fs/promises") // only promise base 
async function writeJson() {
    try{
        await fsp.writeFile("student.json",JSON.stringify(student));
        
    }catch(error){
        console.log(error.message);
    }
}
// writeJson()


// console .log(__dirname);
// console .log(__filename);


const fsp = require("node:fs/promises");
async function readUsers() {
    try {
        const data = await fsp.readFile("data/users.json", "utf8");

        console.log(data);

    } catch (error) {
        console.log(error.message);
    }
}

// readUsers();
// console.log(path.join("data","users.json")); 
 
// console.log(path.resolve("data","users.json"));
// console.log(path.basename())
// console.log(path.extname())

// console.log(os.arch());
// console.log(os.availableParallelism());
// console.log(os.cpus());
// console.log(os.version());
// console.log(os.userInfo());
// console.log(os.uptime());
// console.log(os.platform());
// console.log(os.totalmem());
console.log(os.freemem());
console.log(os.release());

