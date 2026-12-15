const fs = require("fs");
const raw = fs.readFileSync("m000.txt", "utf8");

const levels = raw
  .split(/^;\s*\d+\s*$/m)
  .map(block => block.replace(/^;.*$/gm, "").trim())
  .filter(s => s.length > 0);

console.log("关卡数:", levels.length);
console.log("第一关:\n" + levels[0]);
console.log("最后一关:\n" + levels[levels.length - 1]);

fs.writeFileSync("levels.json", JSON.stringify(levels));
console.log("已写入 levels.json");