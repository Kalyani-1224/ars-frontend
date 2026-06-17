function signUp() {
  let fullName = document.getElementById("fname").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();
  let role = document.getElementById("role").value.trim();

  let responseSpan = document.getElementById("responseSpan");

  responseSpan.innerHTML = "";

  if (fullName === "" || email === "" || password === "" || role === "") {
    responseSpan.innerHTML =
      "<p style='color:white;background-color:#e67e22;font-weight:bold;text-align:center;margin-top:10px;padding:10px;border-radius:5px;'>Please fill all the blanks</p>";

    return;
  }

  let requestBody =
    "fname=" +
    encodeURIComponent(fullName) +
    "&email=" +
    encodeURIComponent(email) +
    "&password=" +
    encodeURIComponent(password) +
    "&role=" +
    encodeURIComponent(role);

  const xmlhttp = new XMLHttpRequest();
  xmlhttp.onreadystatechange = function () {
    if (xmlhttp.readyState === 4) {
      let response = xmlhttp.responseText.trim().toLowerCase();

      console.log("Status:", xmlhttp.status);
      console.log("Response:", response);

      if (xmlhttp.status === 200 || xmlhttp.status === 201) {
        if (response === "success") {
          responseSpan.innerHTML =
            "<p style='color:white;background-color:#27ae60;font-weight:bold;text-align:center;margin-top:10px;padding:10px;border-radius:5px;'>✓ Sign Up Successful</p>";
        } else if (response === "failure") {
          responseSpan.innerHTML =
            "<p style='color:white;background-color:#e74c3c;font-weight:bold;text-align:center;margin-top:10px;padding:10px;border-radius:5px;'>User already registered</p>";
        } else {
          responseSpan.innerHTML =
            "<p style='color:white;background-color:#e74c3c;font-weight:bold;text-align:center;margin-top:10px;padding:10px;border-radius:5px;'>Unexpected Response: " +
            response +
            "</p>";
        }
      } else {
        responseSpan.innerHTML =
          "<p style='color:white;background-color:#e74c3c;font-weight:bold;text-align:center;margin-top:10px;padding:10px;border-radius:5px;'>✗ Sign Up Unsuccessful</p>";
      }
    }
  };

  xmlhttp.onerror = function () {
    responseSpan.innerHTML =
      "<p style='color:white;background-color:#e74c3c;font-weight:bold;text-align:center;margin-top:10px;padding:10px;border-radius:5px;'>✗ Sign Up Unsuccessful</p>";
  };

  xmlhttp.open("POST", "http://localhost:8081/user", true);
  xmlhttp.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
  xmlhttp.send(requestBody);
}

function signIn() {
  let email = document.getElementById("loginEmail").value.trim();

  let password = document.getElementById("loginPassword").value.trim();

  let responseSpan = document.getElementById("responseSpan");

  responseSpan.innerHTML = "";

  if (email === "" || password === "") {
    responseSpan.innerHTML =
      "<p style='color:white;background-color:#e67e22;font-weight:bold;text-align:center;margin-top:10px;padding:10px;border-radius:5px;'>Please fill all the blanks</p>";

    return;
  }

  let requestBody =
    "email=" +
    encodeURIComponent(email) +
    "&password=" +
    encodeURIComponent(password);

  const xmlhttp = new XMLHttpRequest();

  xmlhttp.onreadystatechange = function () {
    if (xmlhttp.readyState === 4) {
      let response = xmlhttp.responseText.trim().toLowerCase();

      if (xmlhttp.status === 200 || xmlhttp.status === 201) {
        if (response === "success") {
          responseSpan.innerHTML =
            "<p style='color:white;background-color:#27ae60;font-weight:bold;text-align:center;margin-top:10px;padding:10px;border-radius:5px;'>✓ Login Successful</p>";
        } else {
          responseSpan.innerHTML =
            "<p style='color:white;background-color:#e74c3c;font-weight:bold;text-align:center;margin-top:10px;padding:10px;border-radius:5px;'>Invalid Email or Password</p>";
        }
      } else {
        responseSpan.innerHTML =
          "<p style='color:white;background-color:#e74c3c;font-weight:bold;text-align:center;margin-top:10px;padding:10px;border-radius:5px;'>✗ Login Unsuccessful</p>";
      }
    }
  };

  xmlhttp.open("POST", "http://localhost:8081/user/signin", true);

  xmlhttp.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");

  xmlhttp.send(requestBody);
}
