const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/contact", (req, res) => {
  const { name, email, course, message } = req.body;

  if (!name || !email || !course || !message) {
    return res.status(400).json({
      success: false,
      message: "Please complete all contact form fields."
    });
  }

  return res.json({
    success: true,
    message: `Thanks ${name}, your query for the ${course} program has been received.`
  });
});

app.post("/api/newsletter", (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({
      success: false,
      message: "Please enter an email address."
    });
  }

  return res.json({
    success: true,
    message: "You have been subscribed to the newsletter successfully."
  });
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Haridwar University platform running on port ${PORT}`);
});
