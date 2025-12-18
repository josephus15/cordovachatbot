import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const PORT = process.env.PORT || 3000;

/* ---------------- ES Module __dirname fix ---------------- */
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/* ---------------- Middleware ---------------- */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* ---------------- View Engine (EJS) ---------------- */
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

/* ---------------- Static Files ---------------- */
app.use(express.static(path.join(__dirname, "public")));

/* ---------------- Portfolio Data ---------------- */
const portfolioData = {
  name: "Josephus Erl Cordova",
  occupation: "Student",
  tagline: "BSIT Student at the University of Cebu",

  skills: [
    "HTML",
    "CSS",
    "JavaScript",
    "Node.js",
    "Express.js",
    "EJS"
  ],

  projects: [
    {
      id: 1,
      name: "Personal Portfolio Website",
      description:
        "A one-page personal portfolio built using Node.js and EJS to showcase my skills and academic projects.",
      technologies: ["Node.js", "EJS", "Express", "CSS"]
    },
    {
      id: 2,
      name: "University Academic Projects",
      description:
        "Various academic projects completed as part of the BSIT program at the University of Cebu.",
      technologies: ["HTML", "CSS", "JavaScript"]
    }
  ],

  contact: {
    email: "Josephuserl15@gmail.com",
    location: "Liloan, Cebu, Philippines"
  }
};

/* ---------------- Routes ---------------- */
app.get("/", (req, res) => {
  res.render("index", { portfolioData });
});

app.get("/api/portfolio", (req, res) => {
  res.json(portfolioData);
});

/* ---------------- Start Server ---------------- */
app.listen(PORT, () => {
  console.log(`Portfolio running at http://localhost:${PORT}`);
});
