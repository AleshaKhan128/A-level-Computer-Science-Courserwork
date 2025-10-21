function validateform(){
  var password=document.forms["registration-form"]["password"].value;
  var confirm_password=document.forms["registration-form"]["confirm_password"].value;
  if (password!=confirm_password){
    alert("Passwords do not match");
    return false;
  }
  if (password.length < 8){
    alert("Password must be at least 8 characters long");
    return false;
  }

  if (!(/[A-Z]/.test(password))){
    alert("Password must contain at least one uppercase letter");
    return false;
  }

  if (!(/[a-z]/.test(password))){
    alert("Password must contain at least one lowercase letter");
    return false;
  }

  if (!(/\d/.test(password))){
    alert("Password must contain at least one digit");
    return false;
  }
}