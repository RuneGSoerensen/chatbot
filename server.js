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


// Tilføj denne funktion øverst i din fil
function sanitizeInput(input) {
  if (typeof input !== "string") return "";

  return input
    .replace(/[<>]/g, "") // Fjerner < og > (forebygger HTML-tags)
    .replace(/javascript:/gi, "") // Fjerner javascript: links
    .replace(/on\w+=/gi, "") // Fjerner event handlers som onclick=
    .trim(); // Fjerner whitespace i start og slut
}

// Alternativ mere grundig version:
function sanitizeInputAdvanced(input) {
  if (typeof input !== "string") return "";

  return input
    .replace(/[<>'"]/g, "") // Fjerner potentielt farlige tegn
    .replace(/script/gi, "") // Fjerner "script" ord
    .slice(0, 500) // Begræns længde til 500 tegn
    .trim();
}


app.post("/chat", (req, res) => {
  let userMessage = req.body.message;

  // Sanitér input FØRST
  userMessage = sanitizeInput(userMessage);

  let botReply = "";
  let error = "";

  // Validér input
  console.log("userMessage:", userMessage, "length:", userMessage.length);
  if (!userMessage || userMessage.trim() === "") {
    error = "Du skal skrive en besked!";
    botReply = "Skriv en besked for at chatte!";
  } else if (userMessage.length < 2) {
    error = "Beskeden skal være mindst 2 tegn lang!";
    botReply = "Din besked er for kort. Prøv igen!";
  } else if (userMessage.length > 500) {
    error = "Beskeden er for lang (max 500 tegn)!";
    botReply = "Din besked er for lang. Prøv at gøre den kortere!";
  } else {
    // Normal chat-logik her...
    const lowerMessage = userMessage.toLowerCase();
    let foundResponse = false;

    for (let response of responses) {
      for (let keyword of response.keywords) {
        if (lowerMessage.includes(keyword)) {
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

    // Gem beskederne kun hvis der ikke er fejl
    if (!error) {
      messages.push({ sender: "Bruger", text: userMessage });
      messages.push({ sender: "Bot", text: botReply });
    }
  }

  res.render("index", { messages, botReply, error });
});


app.get("/", (req, res) => {
  res.render("index", { messages, botReply: "" });
});
// Listen on port 3000
app.listen(3000, () => console.log("Server running at http://localhost:3000"));
