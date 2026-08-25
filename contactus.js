function sendEmail() {

    let email = document.getElementById("email");
    let subject = document.getElementById("subject");
    let msg = document.getElementById("message");


    if (email.value === '' || subject.value === '' || msg.value === '') {
        alert("Please Fill the Fields")
    }
    else {
        alert("Your Message Sent Succesfully");
    }
    

}