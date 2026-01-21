// 1. Nhập số điểm - dùng let - kiểu dữ liệu là string (chuỗi) - prompt để hiện thông báo nhập
let scorePhysics = prompt('Điểm của môn Vật Lý là: ');
let scoreChemistry = prompt('Điểm của môn Hóa Học là: ');
let scoreBiology = prompt('Điểm của môn Sinh Học là: ');

// 2. Dùng parseFloat để đổi kiểu dữ liệu string (chuỗi) sang kiểu Number (số thập phân)
scorePhysics = parseFloat(scorePhysics);
scoreChemistry = parseFloat(scoreChemistry);
scoreBiology = parseFloat(scoreBiology);

//3. Tính toán
let totalScore = scorePhysics + scoreChemistry + scoreBiology;
let averageScore = totalScore / 3;

// 4. Hiển thị kết quả trong console (f12). Để kiểm tra - trước khi cho hiện ra người dùng
console.log("---Kết quả---");
console.log("Tổng điểm 3 môn là: " + totalScore);
console.log("Trung bình điểm 3 môn là: " + averageScore);

// 5. Hiển thị ra trang web người dùng.
document.write("<h3>Kết quả môn học: </h3>");
document.write("Vật Lý: " + scorePhysics + "<br>");
document.write("Hóa Học: " + scoreChemistry + "<br>");
document.write("Sinh Học: " + scoreBiology + "<br>");
document.write("<hr>")
document.write("<b>Tổng điểm: </b>" + totalScore + "<br>");
document.write("<b>Điểm Trung Bình: </b>" + averageScore);


