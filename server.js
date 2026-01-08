// Import the express library
const express = require("express");

// Import the built-in path module
const path = require("path");

// Create an instance of an Express application
const app = express();

// Define a port to run the server on
const PORT = 3000;

// Route handler for GET requests to the root URL (/)
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public/index.html"));
});

// Route handler for GET requests to /contact
app.get("/contact", (req, res) => {
  res.sendFile(path.join(__dirname, "public/contact.html"));
});

// Start the server and listen on the chosen port
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
