function signUp() {
  let fullName = document.getElementById("fname").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  let role = document.getElementById("role").value;

  let requestBody =
    "fname=" +
    fullName +
    "&email=" +
    email +
    "&password=" +
    password +
    "&role=" +
    role;

  const xmlhttp = new XMLHttpRequest();
  xmlhttp.onload = function () {
    let responseText = this.responseText;

    let responseSpan = document.getElementById("responseSpan");

    if (responseText == "success") {
      responseSpan.innerHTML = "<font color='green'>Sign Up Successful</font>";
    } else {
      responseSpan.innerHTML = "<font color='red'>Sign Up Unsuccessful</font>";
    }
  };

  xmlhttp.open("POST", "http://localhost:8081/user", true);
  xmlhttp.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
  xmlhttp.send(requestBody);
}
