// Random Quote Generator
const quotes = [
  "Dream big and dare to fail.",
  "Code is like humor. When you have to explain it, it’s bad.",
  "Simplicity is the soul of efficiency.",
  "Stay hungry, stay foolish.",
  "Don’t let yesterday take up too much of today."
];

function getRandomQuote() {
  const index = Math.floor(Math.random() * quotes.length);
  return quotes[index];
}

console.log("💡 Random Quote:");
console.log(getRandomQuote());
