const revealItems = document.querySelectorAll(".reveal");
const flowerButton = document.querySelector("#flower-button");
const buttonMessage = document.querySelector("#button-message");

const flowerMessages = [
  "A flower for you, even from afar.",
  "If I could, I would hand you a whole bouquet right now.",
  "This little page is my way of keeping my promise today.",
  "Every petal here is carrying love in your direction.",
  "You deserve softness, beauty, and all the flowers in the world.",
];

if (revealItems.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealItems.forEach((item) => observer.observe(item));
}

if (flowerButton && buttonMessage) {
  let messageIndex = 0;

  flowerButton.addEventListener("click", () => {
    messageIndex = (messageIndex + 1) % flowerMessages.length;
    buttonMessage.textContent = flowerMessages[messageIndex];
  });
}
