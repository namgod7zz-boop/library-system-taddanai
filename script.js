
// ================================
// BOOKSPACE JAVASCRIPT
// SEARCH + BORROW HISTORY
// ================================

document.addEventListener("DOMContentLoaded", function () {

    // ================================
    // ELEMENTS
    // ================================

    const searchInput = document.getElementById("searchInput");
    const searchButton = document.getElementById("searchButton");
    const bookCards = document.querySelectorAll(".book-card");
    const noResult = document.getElementById("noResult");
    const bookCount = document.getElementById("bookCount");

    const historyList = document.getElementById("historyList");
    const noHistory = document.getElementById("noHistory");
    const historyCount = document.getElementById("historyCount");
    const clearHistoryButton = document.getElementById("clearHistory");

    // ================================
    // LOAD BORROW HISTORY
    // ================================

    let borrowHistory = JSON.parse(
        localStorage.getItem("borrowHistory")
    ) || [];

    // ================================
    // SEARCH BOOKS
    // ================================

    function searchBooks() {

        const keyword = searchInput.value.trim().toLowerCase();

        let found = 0;

        bookCards.forEach(function (card) {

            const title = card.querySelector("h3").textContent.toLowerCase();
            const author = card.querySelector(".book-info p").textContent.toLowerCase();
            const category = card.querySelector(".category").textContent.toLowerCase();

            const matched =
                title.includes(keyword) ||
                author.includes(keyword) ||
                category.includes(keyword);

            if (matched) {
                card.style.display = "";
                found++;
            } else {
                card.style.display = "none";
            }

        });

        bookCount.textContent = keyword
            ? "พบหนังสือ " + found + " เล่ม"
            : "หนังสือทั้งหมด " + found + " เล่ม";

        noResult.style.display = found === 0 ? "block" : "none";

    }

    searchButton.addEventListener("click", searchBooks);

    searchInput.addEventListener("input", searchBooks);

    searchInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            searchBooks();
        }
    });

    // ================================
    // SAVE BORROW HISTORY
    // ================================

    function saveHistory() {

        localStorage.setItem(
            "borrowHistory",
            JSON.stringify(borrowHistory)
        );

    }

    // ================================
    // DISPLAY BORROW HISTORY
    // ================================

    function displayHistory() {

        historyList.innerHTML = "";

        historyCount.textContent =
            "ยืมแล้ว " + borrowHistory.length + " เล่ม";

        if (borrowHistory.length === 0) {

            noHistory.style.display = "block";

            return;

        }

        noHistory.style.display = "none";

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

            info.appendChild(title);
            info.appendChild(author);
            info.appendChild(status);

            const date = document.createElement("div");
            date.className = "history-date";
            date.textContent = "วันที่ยืม: " + book.date;

            item.appendChild(info);
            item.appendChild(date);

            historyList.appendChild(item);

        });

    }

    // ================================
    // BORROW BOOK
    // ================================

    bookCards.forEach(function (card) {

        const button = card.querySelector(".borrow-btn");

        button.addEventListener("click", function () {

            const title = card.querySelector("h3").textContent;
            const author = card.querySelector(".book-info p").textContent;

            // ตรวจสอบว่ายืมเล่มนี้ไปแล้วหรือไม่
            const alreadyBorrowed = borrowHistory.some(function (book) {
                return book.title === title;
            });

            if (alreadyBorrowed) {

                alert("📚 คุณได้ยืมหนังสือเล่มนี้ไปแล้ว!");

                return;

            }

            // วันที่ยืม
            const date = new Date().toLocaleDateString("th-TH", {
                day: "numeric",
                month: "long",
                year: "numeric"
            });

            // เพิ่มข้อมูลหนังสือ
            borrowHistory.unshift({

                title: title,
                author: author,
                date: date,
                status: "ยืมแล้ว"

            });

            // บันทึกข้อมูล
            saveHistory();

            // แสดงประวัติใหม่
            displayHistory();

            alert(
                "✅ ยืมหนังสือสำเร็จ!\n\n" +
                "ชื่อหนังสือ: " + title + "\n" +
                "ผู้แต่ง: " + author + "\n" +
                "วันที่ยืม: " + date
            );

        });

    });

    // ================================
    // CLEAR BORROW HISTORY
    // ================================

    clearHistoryButton.addEventListener("click", function () {

        if (borrowHistory.length === 0) {

            alert("ยังไม่มีประวัติการยืม");

            return;

        }

        const confirmClear = confirm(
            "คุณต้องการล้างประวัติการยืมทั้งหมดหรือไม่?"
        );

        if (confirmClear) {

            borrowHistory = [];

            saveHistory();

            displayHistory();

            alert("ล้างประวัติการยืมเรียบร้อยแล้ว");

        }

    });

    // ================================
    // INITIAL DISPLAY
    // ================================

    displayHistory();

});
