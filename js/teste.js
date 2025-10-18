document.getElementById("startGame").addEventListener("click", () => {
  document.getElementById("menu-screen").classList.add("hidden");
  document.getElementById("game-screen").classList.remove("hidden");
  const char = document.getElementById("char");
  const letters = "abcdefghijklmnopqrstuvwxyz";
  let i = 0;

  const next = () => {
    const c = letters[Math.floor(Math.random() * letters.length)];
    char.textContent = c.toUpperCase();
  };

  next();

  document.addEventListener("keydown", e => {
    if (e.key.toLowerCase() === char.textContent.toLowerCase()) next();
  });
});
