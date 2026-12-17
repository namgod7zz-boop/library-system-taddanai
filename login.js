
const password = document.getElementById("loginPassword");
const toggle = document.getElementById("togglePassword");

toggle.addEventListener("click", function () {
    if (password.type === "password") {
        password.type = "text";
        toggle.textContent = "ซ่อน";
    } else {
        password.type = "password";
        toggle.textContent = "แสดง";
    }
});

document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const pass = password.value;

    const users = JSON.parse(localStorage.getItem("bookspaceUsers") || "[]");

    const user = users.find(u => u.email === email && u.password === pass);

    if (user) {
        sessionStorage.setItem("bookspaceCurrentUser", JSON.stringify({
            name: user.name,
            email: user.email
        }));

        alert("เข้าสู่ระบบสำเร็จ 🌸 ยินดีต้อนรับ " + user.name);
        window.location.href = "index.html";
    } else {
        alert("อีเมลหรือรหัสผ่านไม่ถูกต้อง");
    }
});

document.getElementById("forgotPassword").addEventListener("click", function(e) {
    e.preventDefault();
    alert("กรุณาติดต่อผู้ดูแลระบบเพื่อรีเซ็ตรหัสผ่าน 🌷");
});
