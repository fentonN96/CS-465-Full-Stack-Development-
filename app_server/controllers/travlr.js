// Controller for Trips page
// Notes: 'req' = incoming browser request
//        'res' = server response we send back

// Here lets us read files by loading Node's file system module.
var fs = require('fs');

// Read trips.json from the data folder. 'fs.readFileSync('./data/trips.json')'.
// Then JSON text is converted into JavaScript array. 'JSON.parse(...)'
var trips = JSON.parse(fs.readFileSync('./data/trips.json', 'utf8'));

//Controller function (Express will run this whenever a user visits the travel page).
const displayTripsPage = (req, res) => {
    //Loads the Handlebars page and then hands it the data (title and trip data).
    res.render('travlr', {
        // variables inside the template. 
        title: 'Available Trips',
        trips: trips  // coming straight from trips.json. (meaning its now with JSON data, controller is dynamic and not static).

    });
};

// export controller (routes can use it, makes it available)
module.exports = {
    displayTripsPage
};