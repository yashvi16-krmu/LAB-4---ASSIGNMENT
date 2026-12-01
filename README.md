A Quiz Game

A simple JavaScript quiz game that uses `prompt()` for input and `alert()` for feedback.

**Web Dev I Lab - Assignment 4**
**Name:** Yashvi
**Roll No:** 2601730023
**Course:** B.Tech CSE (AI/ML), KR Mangalam University

## Features

- 10 predefined questions stored in an array of objects
- Questions asked one by one using a `for` loop
- Answers checked regardless of capital letters or extra spaces
- Immediate feedback, showing the correct answer when wrong
- Score tracking and final score display
- Score-based result message
- Pressing Cancel counts as a wrong answer instead of causing an error
- Restart button on the webpage

## Files

| File | Purpose |
|------|---------|
| `quiz.js` | Questions and quiz logic |
| `index.html` | Webpage that runs the quiz |
| `README.md` | Project documentation |

## How to Run

### Option 1: Browser console

1. Open any browser and press `F12` (Mac: `Cmd + Option + J` in Chrome).
2. Go to the **Console** tab.
3. Copy the full code from `quiz.js`, paste it and press **Enter**.
4. To play again, type `runQuiz()` and press **Enter**.

If the browser blocks pasting, follow the instruction it shows in the console. To paste the code a second time, refresh the page first.

### Option 2: Webpage

1. Download or clone this repository.
2. Keep `index.html` and `quiz.js` in the same folder.
3. Open `index.html` in a browser.

## Concepts Used

- Arrays and objects
- Functions: `runQuiz()`, `isCorrect()`, `normalize()`, `getResultMessage()`
- `for` loop
- `if-else` conditions
- `prompt()`, `alert()` and `console.log()`
- String methods: `toLowerCase()` and `trim()`

## How It Works

1. `score` starts at 0.
2. Each question is shown using `prompt()`.
3. The input and correct answer are converted to lowercase and trimmed.
4. If they match, the score increases by 1.
5. After the last question, the final score is displayed.
