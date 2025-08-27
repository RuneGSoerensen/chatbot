import express, { text } from "express"; // Import express frameworkconst app = express();// Create an instance of express
const app = express(); // Create an instance of express

const names = []; // In-memory array to store names
const messages = []; // In-memory array to store messages

app.set("view engine", "ejs"); // Set EJS as the templating engine
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true })); // For parsing application/x-www-form-urlencoded
// GET - render the index page
app.get("/", (req, res) => {
  res.render("index", { name: "", age: "", error: "", names, messages, botReply: "" });
});

// POST - handle form submission
app.post("/submit", (req, res) => {
  const name = req.body.name;
  const age = req.body.age;
  let error = "";
  if (!name || name.trim() === "") {
    error = "type ur name dummy!";
  } else {
    names.push(name);
  }
  res.render("index", { name, age, error, names });
});



app.post("/chat", (req, res) => {
  const userMessage = req.body.message;
  let botReply = "";

  if (!userMessage || userMessage.trim() === "") {
    botReply = "skriv en besked min makker";
  } else {
    botReply = `Du skrev: ${userMessage}`;

    messages.push({ sender: "User", text: userMessage });
    messages.push({ sender: "Bot", text: botReply });
  }

  
  res.render("index", { name: "", age: "", error: "", names, messages, botReply });
});


app.get("/", (req, res) => {
  res.render("index", { messages, botReply: "" });
});
// Listen on port 3000
app.listen(3000, () => console.log("Server running at http://localhost:3000"));
