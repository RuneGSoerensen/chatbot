import express, { text } from "express"; // Import express frameworkconst app = express();// Create an instance of express
import responses from "./responses.js"; // Import the responses array
const app = express(); // Create an instance of express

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
    resp.keywords.some((keyword) => keyword === cleanKeyword)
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
  let userMessage = req.body.message.toLowerCase().trim();
  let matchedCategory = "ukategoriseret";

  // Sanitér input FØRST
  userMessage = sanitizeInput(userMessage);

  let botReply = "";
  let error = "";

  responses.forEach((resp) => {
    if (resp.keywords.some((keyword) => userMessage.includes(keyword))) {
      const randomIndex = Math.floor(Math.random() * resp.answers.length);
      botReply = resp.answers[randomIndex];
      matchedCategory = resp.category;
    }
  });

  if (matchedCategory === "følelser") {
    botReply += " Vil du fortælle mig mere om hvordan du har det?";
  } else if (matchedCategory === "spørgsmål") {
    botReply += " Spørg endelig igen hvis du vil vide mere!";
  }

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
      messages.push({
        sender: "Bruger",
        text: userMessage,
        time: new Date().toLocaleTimeString("da-DK", {
          hour: "2-digit",
          minute: "2-digit",
        }),
        timestamp: new Date(),
        category: matchedCategory,
      });
      messages.push({
        sender: "Bot",
        text: botReply,
        time: new Date().toLocaleTimeString("da-DK", {
          hour: "2-digit",
          minute: "2-digit",
        }),
        timestamp: new Date(),
        category: matchedCategory,
      });
    }
  }
  const totalMessages = messages.length;
  const userCount = messages.filter((msg) => msg.sender === "Bruger").length;
  const botCount = messages.filter((msg) => msg.sender === "Bot").length;
  while (messages.length > 6) {
    messages.shift(); // Fjern det ældste besked
  }
  res.render("index", {
    messages,
    botReply,
    error,
    totalMessages,
    userCount,
    botCount,
  });
});

app.post("/clear", (req, res) => {
  messages.length = 0;
  res.redirect("/");
});

app.get("/", (req, res) => {
  res.render("index", {
    messages,
    botReply: "",
    totalMessages: 0,
    userCount: 0,
    botCount: 0,
  });
});
// Listen on port 3000, this is essential for this chatbot to function.
app.listen(3000, () => console.log("Server running at http://localhost:3000"));
