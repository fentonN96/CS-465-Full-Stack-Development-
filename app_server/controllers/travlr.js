// Controller for Trips page
// Notes: 'req' = incoming browser request
//        'res' = server response we send back

// Controller function defined as travelList, and the async will let me use 'await'.
// Will run function when a user visits the /travel page (travelList matches route file).
const travelList = async (req, res) => {
    // try/catch block in case fetch fails(MongoDB offline, server down, etct.).
    try {
        // Will call endpoint instead of reading trips.json(dynamic). 
        const response = await fetch('http://localhost:3000/api/trips');
        // Coverts API JSON responese into JavaScript array. 
        // gives trip object that passes through Handlebars view and trips contains the MongoDB data returned by the API.
        const trips = await response.json(); 
    
        // Express loads travlr.hbs view (trips page).
        res.render('travlr', {
        // variables sent to the Handlebars template. 
        // handlebars file loops through trips to display each trip.
            title: 'Available Trips',  // display top of the page.
            trips: trips               // array of trip objects from your API. 

        }); // ending re.render() call
   
    } 
    // if the try block fails, it will jump here to prevent crashing server. 
    catch (err) {
        // logs error to terminal and let's you see what went wrong (API offline, MongoDB error, etc.).
        console.error('Error fetching trips:', err);
        // sends the 500 internal server error response to the browser (better than crashing or sending a blank page).
        res.status(500).send('Server error loading trips');
    }
};  // Closes controller function. 

// export controller (routes can use it, makes it available)
module.exports = {
    travelList      // route file uses 'router.get('travel', travelController.travelList)
};