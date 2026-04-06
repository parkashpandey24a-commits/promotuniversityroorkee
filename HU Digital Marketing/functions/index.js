const functions = require("firebase-functions");
const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.post("/api/contact", (req, res) => {
    const { name, email, course, message } = req.body;

    if (!name || !email || !course || !message) {
        return res.status(400).json({
            success: false,
            message: "Please complete all contact form fields."
        });
    }

    // TODO: Integrate with email service (SendGrid, Nodemailer, etc.)
    // For now, just return success response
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

    // TODO: Integrate with newsletter service (Mailchimp, etc.)
    // For now, just return success response
    return res.json({
        success: true,
        message: "You have been subscribed to the newsletter successfully."
    });
});

// Export the Express app as a Cloud Function
exports.app = functions.https.onRequest(app);
