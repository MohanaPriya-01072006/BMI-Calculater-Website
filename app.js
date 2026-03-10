const express = require("express");
const bodyParser = require("body-parser");

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));

// Serve static css file
app.get("/style.css", function (req, res) {
    res.sendFile(__dirname + "/style.css");
});

// Serve static image file
app.get("/healthy.png", function (req, res) {
    res.sendFile(__dirname + "/healthy.png");
});

// Home route to show form
app.get("/", function (req, res) {
    res.sendFile(__dirname + "/index.html");
});

// BMI calculation route
app.post("/bmicalculator", function (req, res) {

    let name = req.body.name;
    let height = parseFloat(req.body.height);
    let weight = parseFloat(req.body.weight);

    let bmi = weight / (height * height);
    let category = "";
    let categoryColor = "";

    if (bmi < 18.5) {
        category = "Underweight";
        categoryColor = "#eab308";
    } else if (bmi >= 18.5 && bmi < 24.9) {
        category = "Normal";
        categoryColor = "#22c55e";
    } else if (bmi >= 25 && bmi < 29.9) {
        category = "Overweight";
        categoryColor = "#f97316";
    } else {
        category = "Obese";
        categoryColor = "#ef4444";
    }

    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>BMI Result</title>
            <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap" rel="stylesheet">
            <link rel="stylesheet" href="/style.css">
        </head>
        <body>
            <nav class="navbar">
                <div class="nav-container">
                    <a href="/" class="logo">BMI<span>Fit</span></a>
                    <ul class="nav-links">
                        <li><a href="/">Home</a></li>
                        <li><a href="/#about">About BMI</a></li>
                        <li><a href="/#tips">Health Tips</a></li>
                        <li><a href="/#faq">FAQ</a></li>
                        <li><a href="/#contact">Contact</a></li>
                    </ul>
                </div>
            </nav>

            <div class="container" style="min-height: calc(100vh - 100px); display: flex; align-items: center;">
                <div class="card result-card">
                    <h2>Hello, ${name}!</h2>
                    <p class="subtitle">Here is your result</p>
                    
                    <div class="bmi-score">
                        <span class="score">${bmi.toFixed(2)}</span>
                        <span class="label">BMI</span>
                    </div>
                    
                    <div class="category-box" style="background-color: ${categoryColor}20; color: ${categoryColor}; border: 1px solid ${categoryColor}50;">
                        ${category}
                    </div>
                    
                    <a href="/" class="btn back-btn">Calculate Again</a>
                </div>
            </div>

            <footer>
                <div class="footer-content">
                    <div class="footer-brand">BMI<span>Fit</span></div>
                    <ul class="footer-links">
                        <li><a href="/">Home</a></li>
                        <li><a href="/#about">About BMI</a></li>
                        <li><a href="/#tips">Health Tips</a></li>
                        <li><a href="/#faq">FAQ</a></li>
                        <li><a href="/#contact">Contact</a></li>
                    </ul>
                    <p>&copy; 2026 BMIFit. All rights reserved.</p>
                </div>
            </footer>
        </body>
        </html>
    `);
});

app.listen(3000, function () {
    console.log("Server running on port 3000");
});