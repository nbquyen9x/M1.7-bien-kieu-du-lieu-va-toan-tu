// Hàm này sẽ chạy khi ấn chuyển đổi
function areaCircle() {
    // 1. lấy giá trị từ html qua id. lấy giá trị thôi nên ".value"
    let inputData = document.getElementById("inputRadius").value;
    // 2. chuyển kiểu dữ liệu string sang number
    let radius = parseFloat(inputData);
    // 3. tính diện tích
    let area = 3.14 * radius * radius;
    // 4. hiển thị kết quả console
    console.log("Dữ liệu đầu vào bán kính: " + radius + "m");
    console.log("Kết quả tính toán diện tích: " + area + "m2");
    // 5. hiển thị kết quả ra HTML bằng innerHTML
    let message = "<h3>Kết quả: </h3>" + "<b>" + radius + "<sup>2</sup> * 3.14 </b> =<b>&nbsp;&nbsp;" + area.toFixed(1) + " m<sup>2</sup></b>";

    document.getElementById("resultArea").innerHTML = message;

}