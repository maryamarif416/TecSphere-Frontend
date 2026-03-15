// INTERNSHIP FORM
const form = document.getElementById("internshipForm");

form.addEventListener("submit", async function(e){
e.preventDefault(); // page reload stop

const name = document.getElementById("internName").value.trim();
const email = document.getElementById("internEmail").value.trim();
const phone = document.getElementById("internMobile").value.trim();
const course = document.getElementById("internCourse").value;
const resume = document.getElementById("resumeFile").files[0];

// PHONE VALIDATION
const regex = /^[0-9]{10}$/;
if(!regex.test(phone)){
alert("Please enter a valid 10 digit mobile number");
return;
}

// FORM DATA
const formData = new FormData();
formData.append("name", name);
formData.append("email", email);
formData.append("mobile", phone);
formData.append("course", course);

if(resume){
formData.append("resume", resume);
}

try{

const response = await fetch("http://localhost:5000/api/internship/apply",{
method: "POST",
body: formData
});

const data = await response.json();

alert(data.message || "Application submitted successfully!");
form.reset();

}catch(error){
console.error(error);
alert("Error submitting application");
}

});