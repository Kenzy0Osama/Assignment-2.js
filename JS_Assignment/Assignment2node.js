const path = require('path');
const fs = require('fs')
const EventEmitter = require("events");
const os = require("os");
const zlib = require("zlib");
const { pipeline } = require("stream");

//Q 1
function getFileInfo() {
    console.log("File:", __filename);
    console.log("Dir:", __dirname);
}
getFileInfo();


//Q 2
function getFileName(filePath) {
    return path.basename(filePath);
}
console.log(getFileName("/user/files/report.pdf"));


//Q 3
function buildPath(obj) {
    return path.format(obj);
}
console.log(buildPath({
    dir: "/folder",
    name: "app",
    ext: ".js"
}));


//Q 4
function getExtension(filePath) {
    return path.extname(filePath);
}
console.log(getExtension("/docs/readme.md"));


//Q 5
function parseFilePath(filePath) {
    const parsed = path.parse(filePath);
    return {
        Name: parsed.name,
        Ext: parsed.ext
    };
}
console.log(parseFilePath("/home/app/main.js"));


//Q 6
function checkPath(filePath) {
    console.log(path.isAbsolute(filePath));
}
checkPath("/home/user/file.txt");


//Q 7
function joinPaths() {
    console.log(path.join("src", "components", "App.js"));
}
joinPaths();


//Q 8
function resolvePath(filePath) {
    console.log(path.resolve(filePath));
}

resolvePath("./index.js");


//Q 9
function joinTwoPaths(path1, path2) {
    console.log(path.join(path1, path2));
}

joinTwoPaths("/folder1", "folder2/file.txt");


//Q 10
//function deleteFile(filePath) {
 //   fs.unlink(filePath, (err) => {
 //       err ? console.log("Error from file", err) : console.log("done");
 //   });
//}
//deleteFile("./delete.txt");


//Q 11
function createFolder(folderName) {
    fs.mkdirSync(folderName, { recursive: true });
    console.log("Success");
}
createFolder("./newFolder");


//Q 12
const emitter = new EventEmitter();

emitter.on("start", () => {
    console.log("Welcome event triggered!");
});
emitter.emit("start");


//Q 13
const emitter2 = new EventEmitter();

emitter2.on("login", (username) => {
    console.log("User logged in:", username);
});
emitter2.emit("login", "Ahmed");


//Q 14
//function readFileData(filePath) {
  //  const data = fs.readFileSync(filePath, {
   //     encoding: "utf-8",
//          flag: "r"
   // });
   // console.log(data);
//}
//readFileData("./notes.txt");


//Q 15
function writeFileData(filePath, content) {
    fs.writeFile(filePath, content, (err) => {
        if (err) {
            console.log(err);
        } else {
            console.log("done");
        }
    });
}
writeFileData("./async.txt", "Async save");


//Q 16
function checkDirectory(dirPath) {
    console.log(fs.existsSync(dirPath));
}
checkDirectory("./notes.txt");


//Q 17
function getOSInfo() {
    console.log({
        Platform: os.platform(),
        Arch: os.arch()
    });
}
getOSInfo();


//Q 18
function readStream(filePath) {
    const readable = fs.createReadStream(filePath);

    readable.on("data", (chunk) => {
        console.log(chunk);
    });

    readable.on("end", () => {
        console.log("Reading completed!");
    });

    readable.on("error", (err) => {
        console.log(err);
    });
}
readStream("./big.txt");


//Q 19
function copyFile(source, destination) {
    const readStream = fs.createReadStream(source);
    const writeStream = fs.createWriteStream(destination);

    readStream.pipe(writeStream);

    writeStream.on("finish", () => {
        console.log("File copied using streams");
    });

    readStream.on("error", (err) => {
        console.log(err);
    });

    writeStream.on("error", (err) => {
        console.log(err);
    });
}

copyFile("./source.txt", "./dest.txt");


//Q 20
function compressFile() {
    const readStream = fs.createReadStream("./data.txt");
    const gzip = zlib.createGzip();
    const writeStream = fs.createWriteStream("./data.txt.gz");

    readStream.pipe(gzip).pipe(writeStream);

    writeStream.on("finish", () => {
        console.log("File compressed successfully");
    });
}

compressFile();




















