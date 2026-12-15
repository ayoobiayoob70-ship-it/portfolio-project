// 1. Wait for the HTML document to fully load before running code
document.addEventListener("DOMContentLoaded", () => {
  
  // 2. Select elements from the HTML
  const greetingText = document.getElementById("greeting");
  const nameInput = document.getElementById("name-input");
  const actionButton = document.getElementById("action-btn");

  // 3. Track simple state
  let clickCount = 0;

  // 4. Add an event listener for button clicks
  actionButton.addEventListener("click", () => {
    clickCount++;
    const userName = nameInput.value.trim();

    if (userName) {
      greetingText.textContent = `Hello, ${userName}! Button clicked ${clickCount} time(s).`;
    } else {
      greetingText.textContent = `Hello, Guest! Button clicked ${clickCount} time(s).`;
    }
  });

});
