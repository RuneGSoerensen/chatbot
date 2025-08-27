import express, { text } from "express"; // Import express frameworkconst app = express();// Create an instance of express
const app = express(); // Create an instance of express

// Tilføj dette øverst i din server.js
const responses = [
  {
    keywords: ["hej", "hello", "hi"],
    answers: ["Hej med dig!", "Hello there!", "Hej! Hvordan går det?"]
  },
  {
    keywords: ["hvordan går det", "hvordan har du det"],
    answers: ["Jeg har det fint, tak!", "Det går godt med mig!"]
  },
  {
    keywords: ["farvel", "bye", "ses"],
    answers: ["Farvel!", "Vi ses!", "Tak for snakken!"]
  },
  {
    keywords: ["hjælp", "help"],
    answers: [
      "Jeg kan hjælpe dig med at chatte!",
      "Spørg mig om hvad som helst!"
    ]
  }
];

const messages = []; // In-memory array to store messages



app.set("view engine", "ejs"); // Set EJS as the templating engine
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true })); // For parsing application/x-www-form-urlencoded
// GET - render the index page

// POST - handle form submission
// app.post("/submit", (req, res) => {
//   const name = req.body.name;
//   const age = req.body.age;
//   let error = "";
//   if (!name || name.trim() === "") {
//     error = "type ur name dummy!";
//   } else {
//     names.push(name);
//   }
//   res.render("index", { name, age, error, names });
// });



app.post("/chat", (req, res) => {
  const userMessage = req.body.message;
  let botReply = "";

  if (!userMessage || userMessage.trim() === "") {
    botReply = "skriv en besked min makker";
  } else {
    const lowerCaseMessage = userMessage.toLowerCase();
    let foundResponse = false;

    for (let response of responses) {
      for (let keyword of response.keywords) {
        if (lowerCaseMessage.includes(keyword)) {
          // Vælg et tilfældigt svar fra answers array
          const randomIndex = Math.floor(
            Math.random() * response.answers.length
          );
          botReply = response.answers[randomIndex];
          foundResponse = true;
          break;
        }
      }
      if (foundResponse) break;
    }
    if (!foundResponse) {
      botReply = `Du skrev: "${userMessage}". Prøv at skrive "hej" eller "hjælp"!`;
    }
  }

  messages.push({ sender: "User", text: userMessage });
  messages.push({ sender: "Bot", text: botReply });

  res.render("index", { messages, botReply });
});


app.get("/", (req, res) => {
  res.render("index", { messages, botReply: "" });
});
// Listen on port 3000
app.listen(3000, () => console.log("Server running at http://localhost:3000"));
