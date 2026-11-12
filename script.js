
var shorteners = ["bit.ly", "tinyurl.com", "t.co", "goo.gl", "cutt.ly", "is.gd", "rb.gy"];
var scamWords = ["urgent", "verify", "suspended", "winner", "prize", "free gift", "password", "click here", "bank account"];



if (localStorage.getItem("theme") == "light") {
    document.body.classList.add("light");
}
updateThemeButton();

function toggleTheme() {
    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        localStorage.setItem("theme", "light");
    } else {
        localStorage.setItem("theme", "dark");
    }
    updateThemeButton();
}

function updateThemeButton() {
    var button = document.getElementById("theme-toggle");

    if (document.body.classList.contains("light")) {
        button.value = "Night mode";
    } else {
        button.value = "Light mode";
    }
}



var welcome = document.getElementById("welcome-dialog");

if (welcome != null) {
    if (localStorage.getItem("hideWelcome") != "yes") {
        welcome.showModal();
    }
    welcome.onclick = function (event) {
        if (event.target == welcome) {
            closeWelcome();
        }
    };
}

function openWelcome() {
    document.getElementById("dont-show-again").checked = (localStorage.getItem("hideWelcome") == "yes");
    welcome.showModal();
}

function closeWelcome() {
    if (document.getElementById("dont-show-again").checked) {
        localStorage.setItem("hideWelcome", "yes");
    } else {
        localStorage.removeItem("hideWelcome");
    }
    welcome.close();
}

function chooseFromPopup(which) {
    closeWelcome();
    chooseCheck(which);
}


function chooseCheck(which) {
    var names = ["url", "msg", "qr"];
    var fields = {url: "url-input", msg: "msg-input", qr: "qr-file"};

    for (var i = 0; i < names.length; i++) {
        var tab = document.getElementById("tab-" + names[i]);
        var panel = document.getElementById("panel-" + names[i]);

        if (names[i] == which) {
            tab.className = "tab tab-on";
            panel.className = "panel on";
        } else {
            tab.className = "tab";
            panel.className = "panel";
        }
    }

    document.getElementById("result").style.display = "none";
    document.getElementById(fields[which]).focus();
}

function showResult(title, level, site, reasons) {
    var box = document.getElementById("result");
    var list = document.getElementById("result-list");

    document.getElementById("result-title").textContent = title;
    document.getElementById("result-site").textContent = site;

    list.innerHTML = "";
    for (var i = 0; i < reasons.length; i++) {
        var item = document.createElement("li");
        item.textContent = reasons[i];
        list.appendChild(item);
    }

    box.className = "card result " + level;
    box.style.display = "block";
    box.scrollIntoView({block: "nearest"});
}


function analyze(text) {
    var clean = text.split("\n").join(" ");
    var lowerText = clean.toLowerCase();
    var reasons = [];
    var link = "";
    var host = "";

    var words = clean.split(" ");
    for (var i = 0; i < words.length; i++) {
        var word = words[i].toLowerCase();
        if (word.indexOf("http://") == 0 || word.indexOf("https://") == 0 || word.indexOf("www.") == 0) {
            link = words[i];
            break;
        }
    }

    if (link != "") {
        var lowerLink = link.toLowerCase();
        var rest = lowerLink;

        if (rest.indexOf("://") > -1) {
            rest = rest.split("://")[1];
        }
        host = rest.split("/")[0].split("?")[0].split("#")[0];
        if (host.indexOf("@") > -1) {
            host = host.split("@")[1];
        }
        host = host.split(":")[0];

        if (lowerLink.indexOf("http://") == 0) {
            reasons.push("The link does not use HTTPS, so the connection is not secure.");
        }

        var digits = host.split(".").join("");
        if (digits != "" && !isNaN(digits)) {
            reasons.push("The link uses a number address instead of a normal website name.");
        }

        if (lowerLink.indexOf("@") > -1) {
            reasons.push("The link has an @ sign, which can hide the real website.");
        }

        for (var j = 0; j < shorteners.length; j++) {
            if (host == shorteners[j]) {
                reasons.push("It is a short link, so you can't see where it really goes.");
            }
        }

        if (host.indexOf("xn--") > -1) {
            reasons.push("The website name uses look-alike letters.");
        }

        if (host.split(".").length > 4) {
            reasons.push("The link has too many parts before the main website name.");
        }

        if (link.length > 75) {
            reasons.push("The link is very long.");
        }
    }

    for (var k = 0; k < scamWords.length; k++) {
        if (lowerText.indexOf(scamWords[k]) > -1) {
            reasons.push("The message uses a pressure word: " + scamWords[k] + ".");
        }
    }

    var site = "";
    if (host != "") {
        site = "Website: " + host;
    }

    if (link == "" && reasons.length == 0) {
        showResult("No link found", "warn", "", ["Paste a full link, like https://example.com, to check it."]);
    } else if (reasons.length == 0) {
        showResult("Looks safe", "safe", site, ["No common warning signs found."]);
    } else if (reasons.length == 1) {
        showResult("Be careful", "warn", site, reasons);
    } else {
        showResult("Dangerous, do not open", "danger", site, reasons);
    }
}

function checkLink() {
    var field = document.getElementById("url-input");
    var text = field.value.trim();

    if (!check(field, text != "" && text.indexOf(" ") == -1 && text.indexOf(".") > -1,
               "Type one web address without spaces, like example.com.")) {
        return false;
    }

  
    var lower = text.toLowerCase();
    if (lower.indexOf("http://") != 0 && lower.indexOf("https://") != 0 && lower.indexOf("www.") != 0) {
        text = "https://" + text;
    }

    analyze(text);
    return false;
}

function checkMessage() {
    var field = document.getElementById("msg-input");

    if (check(field, field.value.trim().length >= 5, "The message is too short. Paste the whole message.")) {
        analyze(field.value);
    }
    return false;
}




var qrInput = document.getElementById("qr-file");

if (qrInput != null) {
    qrInput.onchange = previewQR;
}

function previewQR() {
    var file = qrInput.files[0];
    var img = document.getElementById("qr-preview");

    if (!file || file.type.indexOf("image/") != 0) {
        if (img != null) {
            img.style.display = "none";
        }
        return;
    }

    if (img == null) {
        img = document.createElement("img");
        img.id = "qr-preview";
        img.alt = "Preview of the QR code you chose";
        img.style.maxWidth = "200px";
        img.style.margin = "0px auto 14px auto";
        img.style.border = "2px solid #4f7bff";
        img.style.borderRadius = "8px";
        qrInput.parentNode.insertBefore(img, qrInput.nextSibling);
    }

    img.src = URL.createObjectURL(file);
    img.style.display = "block";
}

function checkQR() {
    var file = qrInput.files[0];

    if (!check(qrInput, file != undefined && file.type.indexOf("image/") == 0,
               "Choose a picture of the QR code first.")) {
        return false;
    }

    showResult("Check the link inside the code", "warn", "", [
        "Read the code with your phone camera, but do not open the link.",
        "Copy the web address, then use the Link tab to check it."
    ]);
    return false;
}


function check(field, isOk, text) {
    var note = document.getElementById(field.id + "-error");

    if (isOk) {
        if (note != null) {
            note.remove();
        }
        field.style.borderColor = "";
        return true;
    }

    if (note == null) {
        note = document.createElement("p");
        note.id = field.id + "-error";
        note.className = "form-message error";
        field.parentNode.insertBefore(note, field.nextSibling);
    }
    note.textContent = text;
    field.style.borderColor = "#dc2626";
    field.focus();
    return false;
}

function isValidEmail(email) {
    var at = email.indexOf("@");
    var dot = email.lastIndexOf(".");

    return email.indexOf(" ") == -1 && at > 0 && at == email.lastIndexOf("@") && dot > at + 1 && dot < email.length - 1;
}

function showFormMessage(id, type, text) {
    var message = document.getElementById(id);
    message.className = "form-message " + type;
    message.textContent = text;
}




function loginUser() {
    var email = document.getElementById("email");
    var password = document.getElementById("password");

    if (!check(email, isValidEmail(email.value.trim()), "Enter a valid email, like name@domain.com.")) {
        return false;
    }
    if (!check(password, password.value.length >= 8, "The password needs at least 8 characters.")) {
        return false;
    }

    showFormMessage("login-message", "ok", "Logged in. Opening the home page.");
    setTimeout(goHome, 1200);
    return false;
}

function signupUser() {
    var name = document.getElementById("full-name");
    var email = document.getElementById("email");
    var password = document.getElementById("password");
    var again = document.getElementById("confirm-password");
    var agree = document.getElementById("agree");

    if (!check(name, name.value.trim().length >= 2, "Enter your full name.")) {
        return false;
    }
    if (!check(email, isValidEmail(email.value.trim()), "Enter a valid email, like name@domain.com.")) {
        return false;
    }
    if (!check(password, password.value.length >= 8, "The password needs at least 8 characters.")) {
        return false;
    }
    if (!check(again, password.value == again.value, "The two passwords are not the same.")) {
        return false;
    }
    if (!check(agree, agree.checked, "You must agree to the terms of use.")) {
        return false;
    }

    showFormMessage("signup-message", "ok", "Account created. Opening the login page.");
    setTimeout(goLogin, 1200);
    return false;
}

function goHome() {
    window.location.href = "index.html";
}

function goLogin() {
    window.location.href = "login.html";
}