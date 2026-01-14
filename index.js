// Load the dotenv and chalk packages
require('dotenv').config();
const chalk = require('chalk');

// Set up the chatbot's response
const response = "Hello! How can I help you today?";

while(true) {
  // Get user input
  var input = prompt("Enter your message: ");

  // Check if the user wants to end the conversation
  if (input == "bye") {
    console.log(chalk.yellow("Goodbye! It was nice talking to you."));
    break;
  }

  // Output the chatbot's response
  console.log(chalk.blue(response));
}
