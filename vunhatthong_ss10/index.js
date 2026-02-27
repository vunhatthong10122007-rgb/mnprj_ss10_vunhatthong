let students = [
  { id: 1, name: "Nguyễn Văn A", score: 8.5, gender: "Nam" },
  { id: 2, name: "Trần Thị B", score: 4.2, gender: "Nữ" },
  { id: 3, name: "Lê Văn C", score: 9.0, gender: "Nam" },
  { id: 4, name: "Phạm Thị D", score: 5.5, gender: "Nữ" },
  { id: 5, name: "Hoàng Văn E", score: 3.8, gender: "Nam" },
];

const findScr = students.filter((p) => p.score >= 8.0);
console.log(findScr);

const minScr = students.every((p) => p.score < 4.0);
if (minScr === true) {
  console.log("không có sinh viên yếu");
} else {
  console.log("có sinh viên yếu");
}

const studentLabels = students.map((p) => `tên ${p.name} - điểm ${p.score}`);
console.log(studentLabels);
