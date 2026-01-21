// Hàm này sẽ chạy khi ấn chuyển đổi
function convertTemperature() {
    // 1. lấy giá trị từ html qua id. lấy giá trị thôi nên ".value"
    let inputData = document.getElementById("inputCelsius").value;
    // 2. chuyển kiểu dữ liệu string sang number
    let celsius = parseFloat(inputData);
    // 3. tính đoán độ F (fahrenheit)
    let fahrenheit = (celsius / 5) * 9 + 32;
    // 4. hiển thị kết quả console
    console.log("Dữ liệu đầu vào độ C: " + celsius + "°C");
    console.log("Kết quả tính toán độ F: " + fahrenheit + "°F");
    // 5. hiển thị kết quả ra HTML bằng innerHTML
    let message = "<h3>Kết quả: </h3>" + "<b>" + celsius + "°C </b> tương đương với: " + "<b>" + fahrenheit.toFixed(1) + "°F" + "</b>";

    document.getElementById("resultArea").innerHTML = message;
   
}