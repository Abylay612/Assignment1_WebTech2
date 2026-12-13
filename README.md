# BMI Calculator (Assignment 1 — Web Technologies 2)

**Student:** Abylay Maksutov 
**Group:** SE-2508  
**Repository:** https://github.com/Abylay612/Assignment1_WebTech2

## Project Overview
A web application built with **Node.js** and **Express** that calculates Body Mass Index (BMI) from weight (kg) and height (m), validates user input on both client and server sides, classifies results into BMI categories (`Underweight`, `Normal weight`, `Overweight`, `Obese`), and highlights the outcome with color-coded UI states.

---

### Step 1: Project Structure and Configuration Files
Initialized the project folder (`my express app`) with `package.json`, `package-lock.json`, `.gitignore` (excluding `node_modules`), `index.js`, and `README.md`.

![Project Structure](screenshots/ass1_1.png)

### Step 2: Express Setup, Middleware, and Page Renderer
Configured Express on port `3000`, enabled `express.urlencoded({ extended: true })` to parse HTML form submissions, and implemented the HTML/CSS page template.

![Express Setup and Middleware](screenshots/ass1_2.png)

### Step 3: GET Route and Server-Side Input Validation
Added the `GET /` route to render the form and started the `POST /calculate-bmi` handler with server-side validation checking that weight and height are finite positive numbers greater than `0`.

![GET Route and Input Validation](screenshots/ass1_3.png)

### Step 4: Validation Error Response and BMI Calculation Logic
Returned HTTP status `400` with an error message for invalid inputs, computed `BMI = weight / (height * height)` rounded to two decimal places, and mapped values to categories and CSS classes.

![Validation Error and BMI Logic](screenshots/ass1_4.png)

### Step 5: Category Classification and Starting the Server
Completed category assignment (`Underweight`, `Normal weight`, `Overweight`, `Obese`) and started listening on `http://localhost:3000`.

![BMI Categories and Server Listener](screenshots/ass1_5.png)

### Step 6: Running the Server in PowerShell
Started the application from the project directory using `node index.js` and verified that the server listens on port `3000`.

![Server Running in Terminal](screenshots/ass1_6.png)

### Step 7: Testing Normal Weight Result
Submitted valid input (`58` kg, `1.76` m) via `POST /calculate-bmi`, displaying `BMI: 18.72` and the `Normal weight` category with green styling.

![Normal Weight Result](screenshots/ass1_7.png)

### Step 8: Testing Overweight Result
Tested higher weight (`80` kg, `1.76` m), resulting in `BMI: 25.83` and the `Overweight` category highlighted in yellow.

![Overweight Result](screenshots/ass1_8.png)

### Step 9: Testing Obese Result
Tested `100` kg and `1.76` m, resulting in `BMI: 32.28` and the `Obese` category highlighted in red.

![Obese Result](screenshots/ass1_9.png)

### Step 10: Client-Side Validation for Invalid Input
Verified client-side form validation when submitting zero values, triggering a warning prompt before invalid data is processed.

![Client-Side Validation Alert](screenshots/ass1_10.png)

### Step 11: Pushing Project to Public GitHub Repository
Merged remote changes and pushed the project files to the public GitHub repository `Abylay612/Assignment1_WebTech2`.

![GitHub Repository](screenshots/ass1_11.png)

---

## Reflection & Lessons Learned
During this assignment, I practiced building a server-side form handler with Node.js and Express, working with `express.urlencoded` middleware, validating user input on both the client and server, and managing Git branches and remote pushes when syncing local commits with GitHub.# Assignment1_WebTech2