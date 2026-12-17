// ดึงประวัติจาก LocalStorage
let borrowHistory = JSON.parse(
    localStorage.getItem("borrowHistory")
) || [];

// บันทึกประวัติ
function saveHistory() {
    localStorage.setItem(
        "borrowHistory",
        JSON.stringify(borrowHistory)
    );
}

// แสดงประวัติการยืม
function displayHistory() {
    const historyList = document.getElementById("historyList");
    const noHistory = document.getElementById("noHistory");
    const historyCount = document.getElementById("historyCount");

    historyList.innerHTML = "";

    historyCount.textContent = `ยืมแล้ว ${borrowHistory.length} เล่ม`;

    if (borrowHistory.length === 0) {
        noHistory.style.display = "block";
        return;
    }

    noHistory.style.display = "none";

    borrowHistory.forEach((book) => {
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
        status.textContent = "ยืมแล้ว";

        info.append(title, author, status);

        const date = document.createElement("div");
        date.className = "history-date";
        date.textContent = "วันที่ยืม: " + book.date;

        item.append(info, date);
        historyList.appendChild(item);
    });
}

// กดปุ่มยืมหนังสือ
document.querySelectorAll(".borrow-btn").forEach((button) => {
    button.addEventListener("click", function () {
        const card = this.closest(".book-card");

        const title = card.querySelector("h3").textContent;
        const author = card.querySelector(".book-info p").textContent;

        const date = new Date().toLocaleDateString("th-TH", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });

        borrowHistory.unshift({
            title: title,
            author: author,
            date: date
        });

        saveHistory();
        displayHistory();

        alert("ยืมหนังสือ " + title + " เรียบร้อยแล้ว!");

        document.getElementById("history").scrollIntoView({
            behavior: "smooth"
        });
    });
});

// ล้างประวัติ
document.getElementById("clearHistory").addEventListener("click", function () {
    if (borrowHistory.length === 0) return;

    if (confirm("คุณต้องการล้างประวัติการยืมทั้งหมดหรือไม่?")) {
        borrowHistory = [];
        saveHistory();
        displayHistory();
    }
});

// โหลดประวัติเมื่อเปิดเว็บไซต์
displayHistory();