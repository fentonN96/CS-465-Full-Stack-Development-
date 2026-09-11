// Controller for Trips page
// Notes: 'req' means request coming from the browser
//        'res' means response we send back 
const displayTripsPage = (req, res) => {  //Express runs when user visits the page
    // tells Express that the Handlebars file (travlr.hbs will be loaded)
    // and gives it and a variable called title. 
    res.render('travlr', {title: 'Available Trips' });
};

// export controller (routes can use it, makes it available)
module.exports = {
    displayTripsPage
};