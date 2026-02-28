let form=document.querySelector("form")

let username=document.querySelector("#username");
let email=document.querySelector("#email");
let password=document.querySelector("#password");
let hiddenusernamemsg=document.querySelector(".hiddenusernamemsg")
let hiddenpasswordmsg=document.querySelector(".hiddenpasswordmsg")
let hiddenemailmsg=document.querySelector(".hiddenemailmsg")
let hiddensuccessfullmsg=document.querySelector(".hiddensuccessfullmsg")

form.addEventListener("submit",function(dets){
    dets.preventDefault();
    
    let usernameregex=/^[a-zA-Z]{3,15}$/;
    let emailregex=/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    let passwordregex=/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

    if(!usernameregex.test(username.value)){
        hiddenusernamemsg.style.display="initial"
    }

    else{
        hiddenusernamemsg.style.display="none"
    }

    if(!emailregex.test(email.value)){
        hiddenemailmsg.style.display="initial"
    }

    else{
        hiddenemailmsg.style.display="none"
    }

    if(!passwordregex.test(password.value)){
        hiddenpasswordmsg.style.display="initial"
    }

    else{
        hiddenpasswordmsg.style.display="none"
    }

    if(usernameregex.test(username.value) && passwordregex.test(password.value) && emailregex.test(email.value)){
        
        hiddensuccessfullmsg.style.display="initial"
        setTimeout(() => {
            hiddensuccessfullmsg.style.display="none"
        }, 3000);
        
        
        let userData = {
            username: username.value,
            email: email.value.trim(),
            password: password.value
        };


        localStorage.setItem("registeredUser", JSON.stringify(userData));

        form.reset();
    }

    else{
        hiddensuccessfullmsg.style.display="none"
    }

    
})




