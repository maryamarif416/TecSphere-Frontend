// --- Form Elements ---
const loginForm = document.getElementById("loginForm")
const registerForm = document.getElementById("registerForm")
const loginTab = document.getElementById("loginTab")
const signupTab = document.getElementById("signupTab")

// --- Toggle Login / Register ---
loginTab.addEventListener("click", ()=>{
    loginForm.classList.remove("hidden")
    registerForm.classList.add("hidden")
    loginTab.classList.add("active")
    signupTab.classList.remove("active")
})

signupTab.addEventListener("click", ()=>{
    loginForm.classList.add("hidden")
    registerForm.classList.remove("hidden")
    loginTab.classList.remove("active")
    signupTab.classList.add("active")
})

// --- REGISTER FORM SUBMIT ---
registerForm.addEventListener("submit", async (e)=>{
    e.preventDefault()

    const name = document.getElementById("regName").value
    const email = document.getElementById("regEmail").value
    const mobile = document.getElementById("regMobile").value
    const password = document.getElementById("regPassword").value
    // File upload optional, ignore for now

    try{
        const res = await fetch("http://localhost:5000/api/auth/register", {
            method:"POST",
            headers: {"Content-Type":"application/json"},
            body: JSON.stringify({name,email,mobile,password})
        })
        const data = await res.json()
        alert(data.message)
        if(res.ok){
            registerForm.reset()
            registerForm.classList.add("hidden")
            loginForm.classList.remove("hidden")
            loginTab.classList.add("active")
            signupTab.classList.remove("active")
        }
    }catch(err){
        alert("Error: "+err.message)
    }
})

// --- LOGIN FORM SUBMIT ---
loginForm.addEventListener("submit", async (e)=>{
    e.preventDefault()

    const email = document.getElementById("loginEmail").value
    const password = document.getElementById("loginPassword").value

    try{
        const res = await fetch("http://localhost:5000/api/auth/login", {
            method:"POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({email,password})
        })
        const data = await res.json()
        if(res.ok){
            alert(data.message)
            localStorage.setItem("token", data.token)
            loginForm.reset()
        }else{
            alert(data.message)
        }
    }catch(err){
        alert("Error: "+err.message)
    }
})