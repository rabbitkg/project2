console.log("connection Complete");

document.getElementById("login-bt").addEventListener("click", function(){
    const getEmail = document.getElementById("get-email");
    const emailText = getEmail.value;
    console.log(emailText);

    const getPass = document.getElementById("input-pass");
    const passInput = getPass.value;
    console.log(passInput);

    if(emailText == "rabbitkgbd@gmail.com" && passInput == "54321"){
        alert("login Success");
        window.location.assign("/home.html")
    }else{
        alert("login Failed");
    }
})