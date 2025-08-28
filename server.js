import express, { text } from "express"; // Import express frameworkconst app = express();// Create an instance of express
const app = express(); // Create an instance of express

// Tilføj dette øverst i din server.js
const responses = [
  {
    keywords: ["hej", "hello", "hi"],
    answers: ["Hej med dig!", "Hello there!", "Hej! Hvordan går det?"],
  },
  {
    keywords: ["hvordan går det", "hvordan har du det"],
    answers: ["Jeg har det fint, tak!", "Det går godt med mig!"],
  },
  {
    keywords: ["farvel", "bye", "ses"],
    answers: ["Farvel!", "Vi ses!", "Tak for snakken!"],
  },
  {
    keywords: ["rejse", "ferie", "by", "land", "hotel", "strand", "fly"],
    answers: [
      "Rejser giver nye oplevelser! Hvor vil du helst hen?",
      "Strand eller storbyferie – hvad er din favorit?",
      "Har du en drømmerejse du håber på at tage?",
      "At udforske nye steder er altid spændende!",
      "Rejser giver minder for livet. Har du et yndlingssted?",
    ],
  },
  {
    keywords: ["hjælp", "help"],
    answers: [
      "Jeg kan hjælpe dig med at chatte!",
      "Spørg mig om hvad som helst!",
    ],
  },
  {
    keywords: ["dyr", "hund", "kat", "fugl", "natur", "skov", "hav"],
    answers: [
      "Dyr gør livet hyggeligere! Har du selv et kæledyr?",
      "Jeg elsker at høre om dyr – hunde eller katte?",
      "Naturen er fredelig. Kan du lide at gå ture i skoven?",
      "Havet gemmer på så mange hemmeligheder!",
      "At være tæt på naturen giver ro i sjælen. 🌿",
    ],
  },
  {
    keywords: ["computer", "telefon", "app", "program", "teknologi", "spil"],
    answers: [
      "Teknologi ændrer verden hurtigt! Hvad bruger du mest?",
      "Spiller du nogen sjove spil for tiden?",
      "Jeg synes apps er smarte – hvilken kan du ikke undvære?",
      "Hvilken teknologi gør dit liv lettere?",
      "Computere og spil – det er altid et spændende emne!",
    ],
  },
];

const messages = []; // In-memory array to store messages

app.set("view engine", "ejs"); // Set EJS as the templating engine
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true })); // For parsing application/x-www-form-urlencoded
// GET - render the index page

function sanitizeInput(input) {
  if (typeof input !== "string") return "";

  return input
    .replace(/[<>]/g, "") // Fjerner < og > (forebygger HTML-tags)
    .replace(/javascript:/gi, "") // Fjerner javascript: links
    .replace(/on\w+=/gi, "") // Fjerner event handlers som onclick=
    .trim(); // Fjerner whitespace i start og slut
}

app.post("/add-response", (req, res) => {
  const { keyword, answer } = req.body;

  if (!keyword || !answer) {
    console.log("Fejl: Keyword eller answer mangler.");
    return res.redirect("/?error=missing_fields");
  }
  if (keyword.trim().length === 0 || answer.trim().length === 0) {
    console.log("Fejl: Tomme felter");
    return res.redirect("/?error=empty_fields");
  }

  const cleanKeyword = keyword.trim().toLowerCase();
  const cleanAnswer = answer.trim();

  const existingResponse = responses.find((resp) =>
    resp.keywords.some((kw) => kw === cleanKeyword)
  );

  if (existingResponse) {
    // Tilføj til eksisterende svar
    existingResponse.answers.push(cleanAnswer);
    console.log(`Tilføjet nyt svar til eksisterende keyword: ${cleanKeyword}`);
  } else {
    // Opret nyt response-objekt
    responses.push({
      keywords: [cleanKeyword],
      answers: [cleanAnswer],
    });
    console.log(`Oprettet nyt keyword: ${cleanKeyword}`);
  }

  if (!global.userLearnedResponses) {
    global.userLearnedResponses = [];
  }
  global.userLearnedResponses.push({
    keywords: [cleanKeyword],
    answers: [cleanAnswer],
    timestamp: new Date(),
  });

  res.redirect("/?success=response_added");
});

app.post("/chat", (req, res) => {
  let userMessage = req.body.message;

  // Sanitér input FØRST
  userMessage = sanitizeInput(userMessage);

  let botReply = "";
  let error = "";

  // Validér input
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
