const path = require("path");
const fs = require("fs");
const os = require("os");
const EventEmitter = require("events");

// 1) Log current file path and directory
function logCurrentFileAndDir() {
  console.log({
    File: __filename,
    Dir: __dirname,
  });
}

// 2) Return file name from a given path
function getFileName(filePath) {
  return path.basename(filePath);
}

// 3) Build a path from an object
function buildPath(obj) {
  return path.format(obj);
}

// 4) Return file extension
function getFileExtension(filePath) {
  return path.extname(filePath);
}

// 5) Parse a path and return name and ext
function parsePathDetails(filePath) {
  const parsed = path.parse(filePath);

  return {
    Name: parsed.name,
    Ext: parsed.ext,
  };
}

// 6) Check if path is absolute
function isAbsolutePath(filePath) {
  return path.isAbsolute(filePath);
}

// 7) Join multiple segments
function joinSegments(...segments) {
  return path.join(...segments);
}

// 8) Resolve relative path to absolute path
function resolveToAbsolute(relativePath) {
  return path.resolve(relativePath);
}

// 9) Join two paths
function joinTwoPaths(firstPath, secondPath) {
  return path.join(firstPath, secondPath);
}

// 10) Delete a file asynchronously
function deleteFileAsync(filePath) {
  fs.unlink(filePath, (err) => {
    if (err) {
      console.log("Error deleting file:", err.message);
      return;
    }

    console.log(`The ${path.basename(filePath)} is deleted.`);
  });
}

// 11) Create a folder synchronously
function createFolderSync(folderPath) {
  try {
    fs.mkdirSync(folderPath, { recursive: true });
    console.log("Success");
  } catch (error) {
    console.log("Error creating folder:", error.message);
  }
}

// 12) Event emitter listening for "start"
const myEmitter = new EventEmitter();

myEmitter.on("start", () => {
  console.log("Welcome event triggered!");
});

// 13) Emit custom "login" event with username
myEmitter.on("login", (username) => {
  console.log(`User logged in: ${username}`);
});

// 14) Read a file synchronously and log its contents
function readFileSyncContent(filePath) {
  try {
    const content = fs.readFileSync(filePath, "utf8");
    console.log(`the file content => "${content}"`);
  } catch (error) {
    console.log("Error reading file:", error.message);
  }
}

// 15) Write asynchronously to a file
function writeFileAsync(filePath, content) {
  fs.writeFile(filePath, content, (err) => {
    if (err) {
      console.log("Error writing file:", err.message);
      return;
    }

    console.log("File written successfully.");
  });
}

// 16) Check if a directory exists
function checkIfExists(targetPath) {
  return fs.existsSync(targetPath);
}

// 17) Return OS platform and CPU architecture
function getSystemInfo() {
  return {
    Platform: os.platform(),
    Arch: os.arch(),
  };
}

