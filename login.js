const form = document.querySelector("#loginForm");


form.addEventListener("submit",(e)=>{

    e.preventDefault();


    const email = document.querySelector("#email").value;
    const password = document.querySelector("#password").value;


    if(email && password){

        // Save username
    const username = email.split("@")[0];

    localStorage.setItem("username", username);


        // Go to home page
        window.location.href="./index.html";

    }
    else{

        alert("Fill all fields");

    }

});