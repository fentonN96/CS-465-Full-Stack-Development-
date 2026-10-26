# CS-465-Full-Stack-Development-
CS-465 Full Stack Development with MEAN 

Module Eight Journal 
In the CS 465 Full Stack Development course, I have built, with the required resources, Travlr Getaways from a customer-facing travel website into a full-stack application; containing a database, REST API, Angular administrative SPA, and authentication. I think one of the most impactful things I have learned throughout this course is how many different parts need to communicate for even a simple feature to function properly. In the beginning of the course, I observed the different pieces as separate so I could understand the flow better, which included the frontend, backend, API, and database. When I added Angular near the end, I was able to better understand how the whole process works together as a full stack. 

Architecture
The customer-facing application was the start build of the architecture that was made with HTML, CSS, JavaScript, Express, and Handlebars. And, from the middle to the end, the administrative side transformed into an Angular SPA that was created with TypeScript. Express helped organize the application around routes, controllers, models, and views, while Angular started introducing components, services, models, forms, and client-side routing. 
For me, Angular had to be one of the most challenging parts since I would get lost at times due to it having multiple files with similar names. It would seem easy until the screen would include a TypeScript file, HTML template, service, model, route, and API call (carefully checking if it's in app_admin, app_api, app_server, etc.). I had to slow down, take notes to keep track of where I am at, and double-check I was editing the correct file. I would occasionally test with each input file in the terminal, Postman, or MongoDB Compass to confirm the application had been functioning properly so far, to prevent having to turn back and face many errors built up in the end. And once everything started to function correctly, I understood why I needed to separate those responsibilities in order to make a huge application easier to manage. 
 Tools used for this architecture included MongoDB, which provided a NoSQL database for the application, while Mongoose was used for models and schemas. When developing the project, I had started to acknowledge the complete flow from the user interface, through the REST API and Express server, into MongoDB, and then back to the user. 

Functionality 
I had discovered that JavaScript and JSON have different concepts in the project; JavaScript gives the application logic, while JSON gives a structured format for exchanging data. In the Travlr’s REST API, trip information was allowed to go between the backend and frontend in JSON format. 
I have also learned that the refactoring had been getting more important to use since I can work with able to reuse Angular components such as TripListingComponent and TripCardComponent. I didn’t have to keep the entire trip interface together, which helped me separate the responsibilities to make it easier to manage. TripDataService provided a common place for API communication, while Add Trip and Edit Trip components handled their specific operations. I here understood that there is value of being able to reuse UI components and having separating concerns. 
The technologies that were required by the resources to build Travlr included: HTML, CSS, JavaScript, TypeScript, Bootstrap, Handlebars, Angular, Node.js, Express.js, MongoDB, Mongoose, REST APIs, JSON, Passport.js, and JSON Web Tokens. 

Testing
There were multiple different testing methods I had to do throughout this project. In the beginning, I mainly had to check whether the pages had been loaded and displayed the correct information. Later on in the development, I had to implement other methods and endpoints such as GET requests that retrieved trip information, POST requests that created new trips, and PUT requests that updated existing trips. 
Postman had been a useful tool for me since I could test the API separately from the interface. And this had helped with troubleshooting because I could decide whether the problem was coming from the frontend, API, server, or database. 
Near the end of the project, adding in security made the build process a little more complicated. It included administrator login authentication, Passport.js, JSON Web Tokens, protected endpoints, an authentication service, and a JWT interceptor. I thought it was also interesting to test authenticated requests using Bearer tokens using the JSON Web Token Debugger and the Postman site to see if the token was valid. Testing an application here has taught me that it is not all about whether a feature works; it can reveal many advantages for a smoother process in the application.

Reflection
One of the most important takeaways from this course has taught me the meaning of how different layers of the full-stack application are able to communicate; especially why it is separated for better maintainability. I was able to learn how to add a trip, store that information in MongoDB, retrieve it through API, and then display it through Angular that can be edited and eventually protect the administrative features with authentication. 
There were parts of the project that made me frustrated, especially when I had several similarly named files open, or when adding one new layer caused something that previously worked to stop working. At the same time, I took it slow and worked through those problems, which made me retain what I had learned the most. I had become better at different skills such as slowing down, breaking it into parts, and figuring out what caused the problem in the application by doing it one step at a time. I have also kept notes when reading along the full-stack guide instructions to keep tabs on where I am at, and if I had any questions on the functions or why it's the way it is. 
This course has strengthened my interest in software engineering, full-stack development, backend development, and areas related to cloud and DevOps. I am also interested in continuing to explore AI and game development. Even when finishing the course, I do not suddenly know every technology or solution. However, I feel like I now have a better foundation set up when approaching technology I have not used before, understanding how the pieces connect, troubleshooting problems, and continuing to learn. 

<img width="975" height="284" alt="image" src="https://github.com/user-attachments/assets/ba6e15c0-eb9a-4674-945e-f80658416c5f" />
Angular admin SPA is running.
______________________________________________________________________________________________________________________________________________________
<img width="975" height="253" alt="image" src="https://github.com/user-attachments/assets/382ec8e1-823d-46b6-8800-bacc62c49214" />
Express/Node backend is running.
______________________________________________________________________________________________________________________________________________________

<img width="975" height="490" alt="image" src="https://github.com/user-attachments/assets/dfdab5d2-8de2-498d-b635-3e7180ab028e" />
When logged out, there is no edit, or add in option. And if you noticed in the right upper hand corner there is ‘Sign In”.



