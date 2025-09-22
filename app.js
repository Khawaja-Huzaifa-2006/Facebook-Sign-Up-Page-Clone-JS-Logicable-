function toggleMenu() {
    const navlinks = document.getElementById("navLinks");
    if (navlinks.style.display === "block") {
        navlinks.style.display = "none";
    } else {
        navlinks.style.display = "block";
    }
}
function fName() {
    const Fname = document.getElementById("FName");
    const Lname = document.getElementById("LName");
    if (Fname.value === "") {
        Fname.style.borderColor = "red"
    }
    else {
        Fname.style.borderColor = "green"
    }
    if (Lname.value === "") {
        Lname.style.borderColor = "red"
    }
    else {
        Lname.style.borderColor = "green"
        console.log("Firstname:" + " " + Fname.value)
        console.log("Surname:" + " " + Lname.value)
    }
}
function Day_1() {
    const Days = document.getElementById("day")
    if (Days.value === "") {
        Days.style.borderColor = "red"
    }
    else {
        Days.style.borderColor = "green"
        console.log("Day:" + " " + Days.value)
    }
}
function Month_1() {
    const Months = document.getElementById("month")
    if (Months.value === "") {
        Months.style.borderColor = "red"
    }
    else {
        Months.style.borderColor = "green"
        console.log("Month:" + " " + Months.value)
    }
}
function Year_1() {
    const Years = document.getElementById("year")
    if (Years.value === "" || Years.value > "2020") {
        Years.style.borderColor = "red"
    }
    else {
        Years.style.borderColor = "green"
        console.log("Year:" + " " + Years.value)
    }
}
function G_check() {
    const check = document.getElementsByName("Gender")
    const customFields = document.getElementById("c-option")
    let genderCheck = ""
    let Gcheck = false
    for (let i = 0; i < check.length; i++) {
        if (check[i].checked) {
            genderCheck = check[i].value
            Gcheck = true
            break;
        }
    }
    if (Gcheck) {
        console.log("Gender: " + genderCheck);
        if (genderCheck === "Custom") {
            customFields.style.display = "block"
        }
        else {
            customFields.style.display = "none"
        }
    }
}
function O_check() {
    const C_option = document.getElementById("Options")
    if (C_option.value === "") {
        C_option.style.borderColor = "red"
        console.log("No gender selected")
    } else {
        console.log("Custom-gender:" + " " + C_option.value)
    }
}
function ePhone() {
    const email = document.getElementById("Email")
    const pass = document.getElementById("Pass")
    if (email.value === "" || email.value.length < 12) {
        email.style.borderColor = "red"
    } else {
        email.style.borderColor = "green"
        console.log("email:" + " " + email.value)
    }
    if (pass.value === "" || pass.value.length < 10) {
        pass.style.borderColor = "red"
    } else {
        pass.style.borderColor = "green"
        console.log("password:" + " " + pass.value)
    }
}
    function submitForm() {
    preventDefault()
    }
function submitForm() {
    const Fname = document.getElementById("FName")
    const Lname = document.getElementById("LName")
    const Days = document.getElementById("day")
    const Months = document.getElementById("month")
    const Years = document.getElementById("year")
    const email = document.getElementById("Email")
    const pass = document.getElementById("Pass")
    const check = document.getElementsByName("Gender")
    const customFields = document.getElementById("c-option")
    const C_option = document.getElementById("Options")

    if (Fname.value === "") {
        Fname.style.borderColor = "red"
    } else {
        Fname.style.borderColor = "green"
    }

    if (Lname.value === "") {
        Lname.style.borderColor = "red"
    } else {
        Lname.style.borderColor = "green"
    }

    if (Days.value === "") {
        Days.style.borderColor = "red"
    } else {
        Days.style.borderColor = "green"
    }

    if (Months.value === "") {
        Months.style.borderColor = "red"
    } else {
        Months.style.borderColor = "green"
    }

    if (Years.value === "" || Years.value > "2020") {
        Years.style.borderColor = "red"
    } else {
        Years.style.borderColor = "green"
    }

    if (email.value === "" || email.value.length < 12) {
        email.style.borderColor = "red"
    } else {
        email.style.borderColor = "green"
    }

    if (pass.value === "" || pass.value.length < 10) {
        pass.style.borderColor = "red"
    } else {
        pass.style.borderColor = "green"
    }

    let genderCheck = ""
    let Gcheck = false
    for (let i = 0; i < check.length; i++) {
        if (check[i].checked) {
            genderCheck = check[i].value
            Gcheck = true
            break
        }
    }

    if (Gcheck === false) {
        for (let i = 0; i < check.length; i++) {
            check[i].parentElement.style.borderColor = "red"
        }
        customFields.style.display = "none"
    } else {
        for (let i = 0; i < check.length; i++) {
            check[i].parentElement.style.borderColor = "green"
        }

        if (genderCheck === "Custom") {
            customFields.style.display = "block"
            if (C_option.value === "") {
                C_option.style.borderColor = "red"
            } else {
                C_option.style.borderColor = "green"
            }
        } else {
            customFields.style.display = "none"
        }
    }
}