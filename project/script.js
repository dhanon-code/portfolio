// ภารกิจ 1: ตัวแปรและชนิดข้อมูล
const nickname = "นนท์";
const level = 67;
const likesCoding = true;
console.log(
  `ภารกิจ 1: ${nickname} ชั้น ม.${level}`,
  `ชอบเขียนโค้ด: ${likesCoding}`
);
console.log(
  "ภารกิจ 1:",
  typeof nickname, typeof level, typeof likesCoding
);
// ภารกิจ 2: ฟังก์ชันคิดราคา
function calcTotal(price, qty) {
  return price * qty;
}
const juiceTotal = calcTotal(35, 4);
console.log("ภารกิจ 2: น้ำส้ม 4 ขวด", juiceTotal, "บาท");
// ภารกิจ 3: ฟังก์ชันตัดเกรดด้วย if / else
function calcGrade(score) {
  if (score >= 8) {
    return "ดีมาก";
  } else if (score >= 5) {
    return "ผ่าน";
  } else {
    return "ต้องฝึกเพิ่ม";
  }
}
console.log(
  "ภารกิจ 3:", calcGrade(8), calcGrade(5), calcGrade(4)
);
// ภารกิจ 4: Array ของสิ่งที่ชอบ
const favorites = [
  "ปีนผา",
  "ฟุตบอล",
  "เรียน"
];
favorites.push("ทำอาหาร");
for (const item of favorites) {
  console.log("ภารกิจ 4: ชอบ", item);
}
const favCount = favorites.length;
console.log("ภารกิจ 4: ทั้งหมด", favCount, "อย่าง");
// ภารกิจ 5: Object แนะนำตัว + Array ของ Object
const me = {
  name: nickname,
  level: level,
  skills: ["HTML", "CSS", "JavaScript"]
};
const skillCount = me.skills.length;
console.log(
  `ภารกิจ 5: ${me.name} มีทักษะ ${skillCount} อย่าง`
);
const friends = [
  { name: "ต้นนุ้ย", score: 9 },
  { name: "โจ้", score: 6 },
  { name: "กู้ด", score: 3 }
];
for (const friend of friends) {
  const grade = calcGrade(friend.score);
  console.log("ภารกิจ 5:", friend.name, grade);
}