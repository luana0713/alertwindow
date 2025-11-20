const messages = [
 
  '<img class="icone" src="https://cdn3.iconfinder.com/data/icons/flat-actions-icons-9/792/Close_Icon_Dark-256.png" width="50"><br><3',
  '<img class="icone" src="https://cdn3.iconfinder.com/data/icons/flat-actions-icons-9/792/Close_Icon_Dark-256.png" width="50"><br>And if you go,',
  '<img class="icone" src="https://cdn3.iconfinder.com/data/icons/flat-actions-icons-9/792/Close_Icon_Dark-256.png" width="50"><br>I wanna go with you',
  '<img class="icone" src="https://cdn3.iconfinder.com/data/icons/flat-actions-icons-9/792/Close_Icon_Dark-256.png" width="50"><br>And if you die,',
  '<img class="icone" src="https://cdn3.iconfinder.com/data/icons/flat-actions-icons-9/792/Close_Icon_Dark-256.png" width="50"><br>I wanna die with you'
 
];
let index = 0;

// troca de mensagens ao clicar no botão "OK"
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("ok-btn")) {
    changeMessage();
  }
});

function changeMessage() {
  const windows = document.querySelectorAll(".window");
  windows.forEach(windowEl => {
    const messageEl = windowEl.querySelector(".message");

    windowEl.classList.add("fade-out");

    setTimeout(() => {
      index = (index + 1) % messages.length;
      messageEl.innerHTML = messages[index];
      windowEl.classList.remove("fade-out");
      windowEl.classList.add("fade-in");
      setTimeout(() => windowEl.classList.remove("fade-in"), 400);
    }, 300);
  });
}

// --- PARTE NOVA: janela arrastável ---
const windowEl = document.querySelector(".window");
const titleEl = windowEl.querySelector(".barra");

let isDragging = false;
let offsetX, offsetY;

titleEl.addEventListener("mousedown", (e) => {
  isDragging = true;
  const rect = windowEl.getBoundingClientRect();
  offsetX = e.clientX - rect.left;
  offsetY = e.clientY - rect.top;
  windowEl.style.cursor = "grabbing";
  windowEl.style.zIndex = 999; // traz a janela pra frente
});

document.addEventListener("mousemove", (e) => {
  if (!isDragging) return;
  windowEl.style.left = `${e.clientX - offsetX}px`;
  windowEl.style.top = `${e.clientY - offsetY}px`;
  windowEl.style.position = "absolute";
});

document.addEventListener("mouseup", () => {
  isDragging = false;
  windowEl.style.cursor = "default";
});
