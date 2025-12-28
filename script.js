const items = [
  "🍺 Uống 1 ngụm",
  "🍻 Uống 2 ngụm",
  "🥃 UỐNG CẠN",
  "👉 Chỉ định người uống",
  "👥 Uống bên trái",
  "😂 Kể chuyện xấu hổ",
  "🎤 Hát 1 câu",
  "🤪 Bắt chước",
  "✋ Miễn uống",
  "⚔️ Oẳn tù tì",
  "📜 Đặt luật",
  "🔄 Quay + uống",
];

const wheel = document.getElementById("wheel");
const result = document.getElementById("result");
const spinSound = document.getElementById("spinSound");
const winSound = document.getElementById("winSound");

let rotation = 0;
const angle = 360 / items.length;
const radius = 105; // khoảng cách chữ từ tâm (QUAN TRỌNG)

// Vẽ chữ CHUẨN GIỮA MỖI Ô
items.forEach((text, i) => {
  const label = document.createElement("div");
  label.className = "label";

  const rotate = i * angle + angle / 2;
  label.style.transform = `rotate(${rotate}deg) translate(${radius}px) rotate(-90deg)`;

  label.innerText = text;
  wheel.appendChild(label);
});

function spin() {
  spinSound.play();
  if (navigator.vibrate) navigator.vibrate([200, 100, 200]);

  const rand = Math.floor(Math.random() * 360) + 1800;
  rotation += rand;
  wheel.style.transform = `rotate(${rotation}deg)`;

  setTimeout(() => {
    const index = Math.floor((360 - (rotation % 360)) / angle) % items.length;
    result.innerText = "👉 " + items[index];
    winSound.play();
  }, 4000);
}
