
document.addEventListener("DOMContentLoaded", function () {

    const historyList = document.getElementById("historyList");
    const noHistory = document.getElementById("noHistory");
    const historyCount = document.getElementById("historyCount");
    const clearButton = document.getElementById("clearHistory");

    let borrowHistory = JSON.parse(
        localStorage.getItem("borrowHistory")
    ) || [];

    function displayHistory() {

        historyList.innerHTML = "";

        historyCount.textContent =
            borrowHistory.length + " เล่ม";

        if (borrowHistory.length === 0) {
            noHistory.style.display = "block";
            clearButton.style.display = "none";
            return;
        }

        noHistory.style.display = "none";
        clearButton.style.display = "block";

        borrowHistory.forEach(function (book) {

            const item = document.createElement("div");
            item.className = "history-item";

            const info = document.createElement("div");
            info.className = "history-info";

            const title = document.createElement("h3");
            title.textContent = book.title;

            const author = document.createElement("p");
            author.textContent = "ผู้แต่ง: " + book.author;

            const status = document.createElement("span");
            status.className = "history-status";
            status.textContent = book.status || "ยืมแล้ว";

            info.append(title, author, status);

            const date = document.createElement("div");
            date.className = "history-date";
            date.textContent = "วันที่ยืม: " + book.date;

            item.append(info, date);

            historyList.appendChild(item);

        });
    }

    clearButton.addEventListener("click", function () {

        if (borrowHistory.length === 0) return;

        if (confirm("ต้องการล้างประวัติการยืมทั้งหมดหรือไม่?")) {

            borrowHistory = [];

            localStorage.setItem(
                "borrowHistory",
                JSON.stringify(borrowHistory)
            );

            displayHistory();

            alert("ล้างประวัติเรียบร้อยแล้ว!");

        }

    });

    displayHistory();

});
