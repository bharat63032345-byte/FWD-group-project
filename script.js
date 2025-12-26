function registerUser() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if (name === "" || email === "") {
        document.getElementById("regMsg").innerText = "All fields required!";
        return;
    }

    let userData = { name, email };
    localStorage.setItem("user", JSON.stringify(userData));

    document.getElementById("regMsg").innerText =
        "Registration successful! Data stored.";
}

function submitResume() {
    let resume = document.getElementById("resume").value;

    if (resume === "") {
        document.getElementById("resumeMsg").innerText =
            "Please upload resume!";
        return;
    }

    let resumeData = {
        filename: resume,
        submittedAt: new Date().toLocaleString()
    };

    localStorage.setItem("resume", JSON.stringify(resumeData));

    document.getElementById("resumeMsg").innerText =
        "Resume submitted & stored successfully!";
}

function sendMessage() {
    let chatInput = document.getElementById("chatInput");
    let chatBox = document.getElementById("chatBox");

    if (chatInput.value === "") return;

    let userMsg = document.createElement("p");
    userMsg.innerHTML = "<b>You:</b> " + chatInput.value;
    chatBox.appendChild(userMsg);

    let userText = chatInput.value;
    chatInput.value = "";

    setTimeout(() => {
        let companyMsg = document.createElement("p");
        companyMsg.innerHTML =
            "<b>Company:</b> Thank you for your interest! We will review your resume.";
        chatBox.appendChild(companyMsg);
        chatBox.scrollTop = chatBox.scrollHeight;
    }, 1000);
}
