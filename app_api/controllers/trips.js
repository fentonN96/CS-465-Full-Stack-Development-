console.log('tripsList controller was called');

// Add Mongoose and Trip model
const mongoose = require('mongoose'); // loads Mongoose library to talk to MongoDB.
const Trip = mongoose.model('Trip');  // loads Trip model; registered in db.js.

// GET: //api/trips which will list ALL the trips
// When user choses /api/trips, a certain controller function will be called by Express.
// Note: async (asynchronous) means it can pause while waiting for something slow, DOES NOT block rest of server,
//       and will allow 'await' inside it. 
//       This is because it takes time, otherwise server will freeze while waiting for MongoDB to respond.
const tripsList = async (req, res) => {

    // Using the try/catch method for properly error handling. 
    try {
        // Queries MongoDB for ALL trips. 
        // This is the core logic of api/trips endpoint.
        // Note: await means to pause till asynochronous thing finishes. 
        //       Otherwise the code would keep running before the database finished (undefined trips).
        const trips = await Trip
            .find({}) // no filter; return everything. 
            .exec();  // Mongoose method: executes query, returns promise, and makes query compatible with async/await/
                      // promises: let's JavaScript keep running while database is working. 

        // Verifies if the database returned any results.
        if (!trips || trips.length == 0) {
            // REST APIs needs to have a meaningful HTTP status code. 
            return res 
                .status(404) // No data exists.
                .json({ message: 'no trips found'});

        }
        // if successful it will return a full list of trips
        return res
            .status(200) // successfull ALL data returned.
            .json(trips);

    }
    // Another error handling check: runtime or database errors to prevent crashes. 
    catch (err) {
    return res
        .status(500) // Interal server error 
        .json({ message: err.message });
    }
};

// Get: /api/trips/:tripCode will return ONE trip.
const tripsFindByCode = async (req, res) => {
    // the :tripCode parameter is read from the URL (stores in req.param; how to filter for a single trip).
    const tripCode = req.params.tripCode;
    // Error handling: checks if it exists and error in server. 
    try {
        // Queries MongoDB for one trip but code must match the URL parameter.
        const trip = await Trip
            .findOne({ code: tripCode }) // returns ONE document. 
            .exec(); 
        // if trip does not exist. 
        if (!trip) {
            return res
                .status(404)
                .json({ message: 'trip not found' });
        }
        // successfully returns a trip object. 
        return res
            .status(200)
            .json(trip);

    }
    // Checks the rest of the errors for runtime or database errors. 
    catch (err) {
    return res
        .status(500)
        .json({ message: err.message });

    }
};

// POST: /trips - Adds a new Trip
// response must include HTML status code and JSON message to the requesting client. 
const tripsAddTrip = async(req, res) => {
    const newTrip = new Trip({
        code: req.body.code,
        name: req.body.name,
        length: req.body.length,
        start: req.body.start, 
        resort: req.body.resort,
        perPerson: req.body.perPerson,
        image: req.body.image,
        description: req.body.description
    });

    const q = await newTrip.save();

    if(!q)
    {
        // Database returns no data
        return res
            .status(400)
            .json(err);
    } 
    else {  // Return new trip
        return res
            .status(201)
            .json(q);
    }
    // will uncommnet the following line to show results of operation on the console
    // console.log(q)
};

// PUT: /trips/:tripCode - Updates an existing Trip
// Regardless of outcome, response must include HTML status code
// and JSON message to the requesting client
const tripsUpdateTrip = async(req, res) => {
    // Uncomment for debugging
    console.log(req.params);
    console.log(req.body);

    const q = await Trip
        .findOneAndUpdate(
            { 'code' : req.params.tripCode },
            {
                code: req.body.code,
                name: req.body.name,
                length: req.body.length,
                start: req.body.start,
                resort: req.body.resort,
                perPerson: req.body.perPerson,
                image: req.body.image,
                description: req.body.description
            }
        )
        .exec();

        if(!q)
        { // Database returned no data
            return res
                .status(400)
                .json({ message: 'Trip not found'});

        } else { // Return resulting updated trip
            return res
                .status(201)
                .json(q);
        } 

        // Uncomment the following line to show results of operation
        // on the console
        // console.log(q);
};

 // Sends out four controller functions so that the routes file is able to use them. 
 // Note: This is how Node.js module works; route files import functions and map them to URLs. 
module.exports = {
    tripsList,
    tripsFindByCode,
    tripsAddTrip,
    tripsUpdateTrip
};