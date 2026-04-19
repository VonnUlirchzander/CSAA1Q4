function validateForm() {

    
    document.getElementById("nameError").innerHTML = "";
    document.getElementById("birthError").innerHTML = "";
    document.getElementById("sexError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("usernameError").innerHTML = "";
    document.getElementById("passwordError").innerHTML = "";
    document.getElementById("confirmError").innerHTML = "";
    document.getElementById("siteError").innerHTML = "";
    document.getElementById("platformError").innerHTML = "";
    document.getElementById("oftenlyError").innerHTML = "";
    document.getElementById("successMsg").innerHTML = "";

    let isValid = true;

    let name = document.getElementById("fullName").value;
    if (name.length < 2) {
        document.getElementById("nameError").innerHTML = "Name must be at least 2 characters.";
        isValid = false;
    }

    let birth = document.getElementById("date").value;
    if (birth === "") {
        document.getElementById("birthError").innerHTML = "Please Enter a Birthday.";
        isValid = false;
    } else {
        let age = new Date().getFullYear() - new Date(birth).getFullYear();
        if (age < 13) {
            document.getElementById("birthError").innerHTML = "Must be at least 13 years old.";
            isValid = false;
        }
    }

   let sex = document.getElementsByName("sex1").value;
    if (sex === "SELECT") {
    document.getElementById("sexError").innerHTML = "Please select your Sex.";
    isValid = false;
}

    let email = document.getElementById("email").value;
    if (email === "" || !email.includes("@") || !email.includes(".")) {
        document.getElementById("emailError").innerHTML = "Invalid email.";
        isValid = false;
    }

    let username = document.getElementById("username").value;
    let userRegex = /^[A-Za-z0-9]{8,20}$/;
    if (!userRegex.test(username)) {
        document.getElementById("usernameError").innerHTML = "Username must be 8–20 characters only.";
        isValid = false;
    }

    let password = document.getElementById("password").value;
    let passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{10,}$/;
    if (!passRegex.test(password)) {
        document.getElementById("passwordError").innerHTML = "Password must be 10+ chars with upper, lower, number.";
        isValid = false;
    }

    let confirm = document.getElementById("confirm").value;
    if (confirm !== password) {
        document.getElementById("confirmError").innerHTML = "Passwords do not match.";
        isValid = false;
    }

    let genre = document.getElementById("site").value;
    if (genre === "") {
        document.getElementById("siteError").innerHTML = "Please select a site.";
        isValid = false;
    }

    let platforms = document.getElementsByName("platform");
    let checkedPlatform = false;
    for (let i = 0; i < platforms.length; i++) {
        if (platforms[i].checked) {
            checkedPlatform = true;
        }
    }
    if (!checkedPlatform) {
        document.getElementById("platformError").innerHTML = "Select at least one platform.";
        isValid = false;
    }

    let hours = document.getElementsByName("oftenly1");
    let selectedHours = false;
    for (let i = 0; i < hours.length; i++) {
        if (hours[i].checked) {
            selectedHours = true;
        }
    }
    if (!selectedHours) {
        document.getElementById("oftenlyError").innerHTML = "Select how often.";
        isValid = false;
    }

    if (isValid) {
        document.getElementById("successMsg").innerHTML = "Thank you for Enlightening yourself with the Endangered!";
        return false;
    }

    return false;
}