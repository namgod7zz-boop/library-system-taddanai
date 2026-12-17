
// ================================
// BOOKSPACE JAVASCRIPT
// ================================

document.addEventListener("DOMContentLoaded", function () {

    const searchInput = document.getElementById("searchInput");
    const searchButton = document.getElementById("searchButton");
    const bookCards = document.querySelectorAll(".book-card");
    const noResult = document.getElementById("noResult");
    const bookCount = document.getElementById("bookCount");

    // ระบบค้นหาหนังสือ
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

        // แสดงจำนวนหนังสือ
        bookCount.textContent = keyword
            ? "พบหนังสือ " + found + " เล่ม"
            : "หนังสือทั้งหมด " + found + " เล่ม";

        // แจ้งเมื่อไม่พบหนังสือ
        noResult.style.display = found === 0 ? "block" : "none";

    }

    // กดปุ่มค้นหา
    searchButton.addEventListener("click", searchBooks);

    // ค้นหาเมื่อพิมพ์
    searchInput.addEventListener("input", searchBooks);

    // กด Enter เพื่อค้นหา
    searchInput.addEventListener("keydown", function (event) {

        if (event.key === "Enter") {
            searchBooks();
        }

    });

    // ปุ่มดูรายละเอียดหนังสือ
    document.querySelectorAll(".borrow-btn").forEach(function (button) {

        button.addEventListener("click", function () {

            const card = button.closest(".book-card");
            const title = card.querySelector("h3").textContent;
            const author = card.querySelector(".book-info p").textContent;

            alert(
                "📚 รายละเอียดหนังสือ\n\n" +
                "ชื่อหนังสือ: " + title + "\n" +
                "ผู้แต่ง: " + author + "\n\n" +
                "ขณะนี้เป็นระบบตัวอย่าง ยังไม่เปิดบริการยืมหนังสือ"
            );

        });

    });

});
