// Main homepage (controller)
// Notes: 'req' means request coming from the browser
//        'res' means response we send back 
const homePage = (req, res) => {
    // render (load specific file handlebars view) the index and then send a title variable
    res.render('index', { title: 'Travlr Getaways' }); 
}; 

// Export the controller function (routes can use it)
// route file(index.js) can call the homePage when a user visits the homepage ('/')
module.exports = {
    homePage
};