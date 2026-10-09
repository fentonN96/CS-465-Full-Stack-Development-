//Inputting Mongoose, a tool that lets Node.js talk to MongoDB.
const mongoose = require('mongoose');

// Chose a host for the database.
// Note: Use DB_HOST if it is set in the environment, otherwise default to localhost.
const host = process.env.DB_HOST || '127.0.0.1';

// Make the MongoDB connection string.
// Will tell Mongoose which database to connect to. And 'travlr' will be the name of the database.
const dbURI = `mongodb://${host}/travlr`;

// loads a built-in Node.js tool 'readline' that will help the app listen for keyboard signals on Windows (Ctrl + C).
// will close MongoDB connection 'gracefully' instead of crashing. (cleanly)
const readLine = require('readline');



// Build the connection string (to MongoDB) and set the connection timeout.
// timeout is in milliseconds (delay connection by 1 second).
const connect = () => {
    setTimeout(() => mongoose.connect(dbURI, {
    }), 1000);
}



// Monitor connection events
// the console logs will help debug connection issues.
mongoose.connection.on('connected', () => {
    console.log(`Mongoose connected to ${dbURI}`);
});

mongoose.connection.on('error', err => {
    console.log('Mongoose connection error: ', err);
});

mongoose.connection.on('disconnected', () => {
    console.log('Mongoose disconnected');
});



// Windows specific listener
// will help prevent Window from breaking the connection abruptly.
if(process.platform === 'win32'){
    const r1 = readLine.createInterface({
        input: process.stdin,
        output: process.stdout
    });
    r1.on('SIGINT', () => {
        process.emit("SIGINT");
    });
}



// Configure for Graceful Shutdown
// Makes sure th database connection closes cleanly.
const gracefulShutdown = (msg) => {
    mongoose.connection.close(() => {
        console.log(`Mongoose disconnected through ${msg}`);
    });
};



// Event Listeners to process graceful shutdowns (different shutdown scenarios).

// Shutdown invoked by nodemon signal (restart)
process.once('SIGUSR2', () => {
    gracefulShutdown('nodemon restart');
    process.kill(process.pid, 'SIGUSR2');
});

// Shutdown invoked by app termination (Ctrl+C)
process.on('SIGINT', () => {
    gracefulShutdown('app termination');
    process.exit(0);
});

// Shutdown invoked by container termination (Heroku, Docker, etc.).
process.on('SIGTERM', () => {
    gracefulShutdown('app shutdown');
    process.exit(0);
});



// Make initial connection to DB
connect();

// Importing the Trip schema so Mongoose registers it. 
require('./travlr');

//Export Mongoose (so other files can use the connection).
module.exports = mongoose;