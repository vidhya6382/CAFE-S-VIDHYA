
    const menuToggle = document.getElementById("menuToggle");
    const navList = document.getElementById("navList");

    menuToggle.addEventListener("click", () => {
      navList.classList.toggle("active");
      menuToggle.classList.toggle("open");
    });
  function register(){
    let name = document.getElementById("name").value.trim();
    let nameError = document.getElementById("nameError");

    let email = document.getElementById("email").value.trim();
    let emailError = document.getElementById("emailError");

    let message = document.getElementById("message").value.trim();
    let messageError = document.getElementById("messageError");

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    let isValid = true;

    // clear previous errors
    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";

    // name validation
    if(name === ""){
        nameError.textContent = "Please enter your name!";
        isValid = false;
    }

    // email validation
    if(email === ""){
        emailError.textContent = "Please enter your email!";
        isValid = false;
    }
    else if(!email.match(emailPattern)){
        emailError.textContent = "Invalid email format!";
        isValid = false;
    }

    // message validation
    if(message === ""){
        messageError.textContent = "Please enter a message!";
        isValid = false;
    }

    if(isValid){
        alert("Message sent successfully!");
    }
}
