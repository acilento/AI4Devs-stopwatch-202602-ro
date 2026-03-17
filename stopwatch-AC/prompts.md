# Prompts Used

## Chatbot: Claude (Opus-4.6)

## Prompt 1:
Create a stopwatch app using only HTML, CSS, and JavaScript.

Requirements:
- Show time in the format HH:MM:SS.ms
- Include buttons for Start, Pause, Resume and Clear/Reset
- Make the UI clean, modern, and centered on the page
- Use responsive design so it works on desktop and mobile
- Use high-precision timing with Date.now() or performance.now()
- Keep the code well organized and commented
- Do not use any external libraries

Behavior:
- Start begins counting from zero
- Pause stops the timer without resetting it
- Resume continues from the paused time
- Reset stops the timer and returns display to 00:00:00.00

Use two separate files: index.html and script.js.

The index.html already has this base structure:

<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Timer and Countdown</title>
<link rel="stylesheet" href="styles.css">
</head>
<body>
<h1>Timer and Countdown</h1>
<script src="script.js"></script>
</body>
</html>

## Result:
Here's your stopwatch app across three files. A few highlights on the implementation:
Timing — Uses performance.now() with a delta-based approach so elapsed time is computed from timestamp differences rather than accumulated intervals, keeping it drift-free regardless of frame rate.
State machine — The UI has three states (idle → running → paused) that control which buttons are visible. The accumulated time from previous run segments is tracked in elapsedBefore, so pausing and resuming is seamless.
Extras included:

A decorative SVG ring that completes one revolution every 60 seconds
Keyboard shortcuts: Space toggles start/pause/resume, R resets when paused
Blinking colons while the timer is running
Responsive sizing that scales cleanly down to small screens

To use it, just open index.html in a browser — all three files should be in the same folder.