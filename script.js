'use strict';

const $navbar = document.querySelector("[data-navbar]");
const $navToggler = document.querySelector("[data-nav-toggler]");


$navToggler.addEventListener("click" , () => $navbar.classList.toggle("active"))



const $header = document.querySelector("[data-header]");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        $header.classList.add("active");
    } else {
        $header.classList.remove("active");
    }
});



const $toggleBtns = document.querySelectorAll("[data-toggle-btn]");

$toggleBtns.forEach($toggleBtn => {
    $toggleBtn.addEventListener("click", () => {
        $toggleBtn.classList.toggle("active");
    })
})



const username = localStorage.getItem("username");

const authSection = document.querySelector("#auth-section");


if(username && authSection){

    authSection.innerHTML = `

        <span class="label-medium user-name">
            ${username}
        </span>

        <button class="btn btn-fill label-medium" id="logout-btn">
            Logout
        </button>

    `;


    document.querySelector("#logout-btn")
    .addEventListener("click",()=>{

        localStorage.removeItem("username");

        window.location.reload();

    });

}
