function login(){
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if(user === "Rolandklarex" && pass === "rolandklarex123"){
        localStorage.setItem("loggedIn","true");
        window.location.href = "page1.html";
    } else {
        document.getElementById("error").innerText = "You are wrong dude";
    }
}

function checkAuth(){
    if(localStorage.getItem("loggedIn") !== "true"){
        window.location.href = "login.html";
    }
}

function logout(){
    localStorage.removeItem("loggedIn");
    window.location.href = "login.html";
}