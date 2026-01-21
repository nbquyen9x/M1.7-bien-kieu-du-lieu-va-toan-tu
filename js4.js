// Hàm này sẽ chạy khi ấn chuyển đổi
function circumference() {
    // 1. lấy giá trị từ html qua id. lấy giá trị thôi nên ".value"
    let inputData = document.getElementById("inputRadius").value;
    // 2. chuyển kiểu dữ liệu string sang number
    let radius = parseFloat(inputData);
    // 3. tính chu vi
    let circumferenceCircle = 3.14 * radius * 2;
    // 4. hiển thị kết quả console
    console.log("Dữ liệu đầu vào bán kính: " + radius + "m");
    console.log("Kết quả tính toán chu vi: " + circumferenceCircle + "m");
    // 5. hiển thị kết quả ra HTML bằng innerHTML
    let message = "<h3>Kết quả: </h3>" + "<b>" + radius + " * 2 * 3.14 </b> =<b>&nbsp;&nbsp;" + circumferenceCircle.toFixed(2) + " m</b>";

    document.getElementById("resultArea").innerHTML = message;

}