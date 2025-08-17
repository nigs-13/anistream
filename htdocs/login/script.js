
// fetchingData
let emails=[],usernames=[];

async function getdata()
{
    const usernameData=await fetch(`https://${window.location.hostname}/api/index.php/users/userinfo/username`)
    const usernameRecord=await usernameData.json()
    usernameRecord.forEach(record=>{
        usernames.push(record.username)
    })

    const emailData=await fetch(`https://${window.location.hostname}/api/index.php/users/userinfo/email`)
    const emailRecord=await emailData.json()
    emailRecord.forEach(record=>{
        emails.push(record.email)
    })
    return true;
}


async function createUser(username)
{
    const response=await fetch(`https://${window.location.hostname}/api/newUser.php/${username}`)
    const result=await response.json()
    return result.status
}

document.getElementById("sgnsubbtn").setAttribute('disabled','disabled')
getdata().then
(stat=>
    {
        if(!stat)
            {
                document.getElementById("sgnsubbtn").setAttribute('disabled','disabled')
            }
            else
            {
                document.getElementById("sgnsubbtn").removeAttribute('disabled')
                document.getElementById('mainbody').style.display = 'flex';
            }
    
}
)

// Toggle Mechanism
var box=document.getElementById("toggle")
var mark=document.getElementById("box")
var lgn=document.getElementById("lgnform")
var sgn=document.getElementById("sgnform")

box.addEventListener('click', function () {
    if (mark.style.left === "50%") {
        mark.style.left = "0%"; 
        sgn.style.display="none";
        lgn.style.display="block";
        

    } else {
        mark.style.left = "50%"; 
        lgn.style.display="none";
        sgn.style.display="block"
    }
});


// Form Validation
document.addEventListener("DOMContentLoaded", () => {
    var signinname=document.getElementById("signinname")
    var signinemail=document.getElementById("signinemail")
    var signinpwd=document.getElementById("signinpwd")
    var signincpwd=document.getElementById("signincpwd")

    var accCreated=document.getElementById('accCreated')
    var accFailed=document.getElementById('accFailed')
    var loginTrue=document.getElementById('loginTrue')
    var loginFalse=document.getElementById('loginFalse')
    var noRecord=document.getElementById('noRecord')
    var errorLog=document.getElementById('errorLog')

    nameValid=false;
        emailValid=false;
        passwordValid=false;

        // Sign-in form validation
        const signinNameNotice = document.getElementById("signinNameNotice");
        const signinMailNotice = document.getElementById("signinMailNotice");
        const signinPWNotice = document.getElementById("signinPWNotice");
        const signinCPWNotice = document.getElementById("signinCPWNotice");


        signinname.addEventListener("input", () => {
            if ((signinname.value.trim().length < 5)&&(signinname.value.includes(' '))) {
                signinNameNotice.textContent = "Name not valid! Either too small or contains whitespace.";
                signinNameNotice.style.display = "block";
                signinname.style.color = 'red';
            } else {
                signinname.style.color = 'white';
                signinNameNotice.style.display = "none";
        
                if (Array.isArray(usernames) && usernames.includes(signinname.value)) {
                    signinNameNotice.textContent = "Username Already Taken";
                    signinNameNotice.style.display = "block";
                    signinname.style.color = 'red';
                } else {
                    signinname.style.color = 'green';
                    signinNameNotice.style.display = "none";
                    nameValid = true;
                }
            }
        });
        

        signinemail.addEventListener("input", () => {
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
            if (!emailPattern.test(signinemail.value.trim())) {
                signinMailNotice.textContent = "Enter a valid email address.";
                signinMailNotice.style.display = "block"; // Make sure it's visible
                signinemail.style.color = 'red'; // Change input color to red
            } else {
                signinemail.style.color = 'white'; // Reset input color to white
                signinMailNotice.style.display = "none"; // Hide notice if valid format
        
                if (emails.includes(signinemail.value)) {
                    signinMailNotice.textContent = "Email Already Taken";
                    signinMailNotice.style.display = "block"; // Show message if email is taken
                    signinemail.style.color = 'red'; // Change input color to red
                } else {
                    signinMailNotice.style.display = "none"; // Hide message if email is not taken
                    signinemail.style.color = 'green'; // Reset input color to white
                    emailValid=true;
                }
            }
        });
        

        function validatePasswords() {
            if (signinpwd.value.trim().length < 6) {
                signinPWNotice.textContent = "Password must be at least 6 characters.";
                signinPWNotice.style.display = "block";
            } else {
                signinPWNotice.style.display = "none";
                signinPWNotice.textContent = ""; 
            }
        
            if (signincpwd.value.trim() === signinpwd.value.trim() && signinpwd.value.trim().length >= 6) {
                signinCPWNotice.style.display = "none";
                signincpwd.style.color = "green";
                signinpwd.style.color = "green";
                passwordValid = true;
            } else {
                signinCPWNotice.textContent = "Passwords do not match.";
                signinCPWNotice.style.display = "block";
                signincpwd.style.color = "red";
                signinpwd.style.color = "red";
                passwordValid = false;
            }
        }
        
        signinpwd.addEventListener("input", validatePasswords);
        signincpwd.addEventListener("input", validatePasswords)        


    sgn.addEventListener('submit', async (event) => {
        if (!nameValid || !emailValid || !passwordValid) {
            event.preventDefault();
            alert("Please enter valid credentials before submitting.");
        } else {
            event.preventDefault();

            const response = await fetch(`https://${window.location.hostname}/login/signin.php`, {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    "name": signinname.value,
                    "email": signinemail.value,
                    "pw": signinpwd.value
                })
            });

            if (response.ok) {
                const result = await response.json(); // Parse response as JSON
                console.log(result);
                accCreated.style.display='flex'
                setTimeout(()=>
                {
                    accCreated.style.display='none'
                },1000);

                createUser(signinname.value).then(result=>console.log(result))
                location.reload()
            } else {
                console.error("Failed to submit form:", response.status);
                accFailed.style.display='flex'
                setTimeout(()=>
                {
                    accFailed.style.display='none'
                },1000);
            }
                        
        }
    });
        
    // Login form validation
    const loginNameNotice = document.getElementById("loginNameNotice");
    const loginPWNotice = document.getElementById("loginPWNotice");
    var loginemail=document.getElementById("loginemail")
    var loginpwd=document.getElementById("loginpwd")

    lgn.addEventListener('submit', async(event)=>{
        
        if(loginemail.value!==""&&loginpwd.value!=="")
        {
            event.preventDefault();
            const response = await fetch(`https://${window.location.hostname}/login/logindb.php`, {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    "email": loginemail.value,
                    "pw": loginpwd.value
                })
            });

            if (response.ok) 
            {
                const result = await response.json(); // Parse response as JSON
                console.log(result);
                if(result.status==='Record Not Found')
                {
                    noRecord.style.display='flex'
                    setTimeout(()=>
                    {
                        noRecord.style.display='none'
                    },1000);
                }
                else
                {
                    if(result.status){
                        const date=new Date
                        date.setDate(date.getDate()+1)

                        loginTrue.style.display='flex'
                        setTimeout(()=>
                        {
                            loginTrue.style.display='none'
                        },1000)
                        window.location.href='https://anistream.ct.ws'
                        document.cookie = "username=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=anistream.ct.ws";
                        document.cookie= `username=${result.username}; expires=${date}; path=/; domain=anistream.ct.ws`;
                    }
                    else if(!result.status)
                    {
                        loginFalse.style.display='flex'
                        setTimeout(()=>
                        {
                            loginFalse.style.display='none'
                        },1000);
                    }
                }
            } else {
                console.error("Failed to submit form:", response.status);
                errorLog.style.display='flex'
                setTimeout(()=>
                {
                    errorLog.style.display='none'
                },1000);
            }
        }  
        else
        {
            loginFalse.style.display='flex'
                setTimeout(()=>
                {
                    loginFalse.style.display='none'
                },1000);
        }
    })


    //Viewing Password
    var pw=document.getElementById("eye1")
    var cpw=document.getElementById("eye2")
    
    pw.addEventListener('click',function()
    {
        if(signinpwd.type==="password")
        {
            signinpwd.type="text"
            eye1.name="eye-off-outline"
    
        }
        else
        {
            signinpwd.type="password"
            eye1.name="eye-outline"
        }
    })
    
    cpw.addEventListener('click',function()
    {
        if(signincpwd.type==="password")
        {
            signincpwd.type="text"
            eye2.name="eye-off-outline"
    
        }
        else
        {
            signincpwd.type="password"
            eye2.name="eye-outline"
        }
    })

});



console.log(document.referrer=="")
console.log(document.referrer)