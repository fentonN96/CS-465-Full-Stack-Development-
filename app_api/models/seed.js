// Here is the DB connection and Trip schema
// loads the Trip model so that the data can be inserted in the 'trips' collection.
const Mongoose = require('./db');
const Trip = require('./travlr');

// Read the seed data from JSON file.
// Note: fs is file system module (built into Node).
//       readFileSync is reading the file immediately (no async needed).
//       JSON.parse is converting the JSON text into a JavaScript array of objects.
var fs = require('fs');
var trips = JSON.parse(fs.readFileSync('./data/trips.json', 'utf8'));

// delete any existing records, and then input the seed data.
const seedDB = async () => {
    await Trip.deleteMany({}); // removes all existing data from "trips" collection.
    await Trip.insertMany(trips); // inserts the new trips (from trips.json).
};

// Make the MongoDB connection closed and then then exit. 
// After the seeding is done, close the connection so Node can shut down cleanly.
seedDB().then(async () => {
    await Mongoose.connection.close(); // close DB connection.
    process.exit(0); // exit script successfully.
});