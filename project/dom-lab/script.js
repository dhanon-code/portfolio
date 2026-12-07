const likes = ["เรียนสิ่งใหม่ๆ", "ฟุตบอล", "ออกกำลังกาย", "เล่นเกม"];
const list = document.querySelector("#likes");
for (const like of likes) {
  const li = document.createElement("li");
  li.textContent = like;
  list.append(li);
}
console.log("จำนวนรายการ:", list.children.length);
const greetings = [
  "สวัสดี ฉันชื่อนนท์",
  "ยินดีที่ได้รู้จักนะ",
  "สวัสดีครับ"
];
let index = 0;
const greeting = document.querySelector("#greeting");
const greetBtn = document.querySelector("#greetBtn");
greetBtn.addEventListener("click", function () {
  index = index + 1;
  if (index === greetings.length) {
    index = 0;
  }
  greeting.textContent = greetings[index];
  console.log("index:", index);
});

const card = document.querySelector("#card");
const themeBtn = document.querySelector("#themeBtn");
themeBtn.addEventListener("click", function () {
  card.classList.toggle("night");
});