const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

const questionScreen = document.getElementById("questionScreen");
const yesScreen = document.getElementById("yesScreen");

// Make NO button run away
noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * 250 - 100;
  const y = Math.random() * 120 - 50;

  noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

// YES button click
yesBtn.addEventListener("click", () => {
  questionScreen.classList.add("hidden");
  yesScreen.classList.remove("hidden");
});
