document.getElementById("premium-btn").addEventListener("click", function () {
    window.location.href = "premium.html";
});


const likeBtn = document.querySelector(".like-or i");

likeBtn.addEventListener("click", function () {
    likeBtn.classList.toggle("red");
});
