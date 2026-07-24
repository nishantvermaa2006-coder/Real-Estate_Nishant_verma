const form = document.querySelector("#loginForm");


form.addEventListener("submit",(e)=>{

    e.preventDefault();


    const email = document.querySelector("#email").value;
    const password = document.querySelector("#password").value;


    if(email && password){

        // Save username
        localStorage.setItem("username", email);


        // Go to home page
        window.location.href="./index.html";

    }
    else{

        alert("Fill all fields");

    }

});