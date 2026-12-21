const cover = document.querySelector(".cover");
const openBtn = document.querySelector(".cover button");
const page = document.getElementById("bookPage");
const backBtn = document.getElementById("backBtn");

openBtn.addEventListener("click", () => {
    cover.hidden = true;
    page.hidden = false;
});

backBtn.addEventListener("click", () => {
    page.hidden = true;
    cover.hidden = false;
});