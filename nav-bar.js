let menuBtn = document.getElementById("menu-btn");
let sidebar = document.querySelector(".sidebar");

menuBtn.onclick = () => {
    sidebar.classList.toggle("active");
}