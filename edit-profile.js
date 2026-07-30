// =====================================
// EDIT PROFILE PAGE
// =====================================

const editProfileForm =
    document.getElementById("editProfileForm");

const editName =
    document.getElementById("editName");

const editEmail =
    document.getElementById("editEmail");

const editPhone =
    document.getElementById("editPhone");

const profileMessage =
    document.getElementById("profileMessage");

const loggedInUser =
    JSON.parse(localStorage.getItem("loggedInUser"));


// =====================================
// LOGIN CHECK
// =====================================

if (!loggedInUser) {

    alert("Please login first.");

    window.location.href = "login.html";

}


// =====================================
// LOAD USER DATA
// =====================================

if (loggedInUser) {

    editName.value = loggedInUser.name || "";

    editEmail.value = loggedInUser.email || "";

    editPhone.value = loggedInUser.phone || "";

}


// =====================================
// SAVE PROFILE
// =====================================

editProfileForm.addEventListener("submit", function(e){

    e.preventDefault();

    const name = editName.value.trim();

    const email = editEmail.value.trim().toLowerCase();

    const phone = editPhone.value.trim();

    if(name==="" || email==="" || phone===""){

        profileMessage.innerHTML="Please fill all fields.";

        profileMessage.style.color="red";

        return;

    }

    if(!/^[0-9]{10}$/.test(phone)){

        profileMessage.innerHTML="Enter valid 10 digit mobile number.";

        profileMessage.style.color="red";

        return;

    }

    let users =
        JSON.parse(localStorage.getItem("users")) || [];

    // Duplicate email check
    const emailExist = users.find(user =>

        user.email.toLowerCase()===email &&
        user.id!==loggedInUser.id

    );

    if(emailExist){

        profileMessage.innerHTML="Email already exists.";

        profileMessage.style.color="red";

        return;

    }

    // Duplicate phone check
    const phoneExist = users.find(user =>

        user.phone===phone &&
        user.id!==loggedInUser.id

    );

    if(phoneExist){

        profileMessage.innerHTML="Phone number already exists.";

        profileMessage.style.color="red";

        return;

    }

    // Update user
    users = users.map(user=>{

        if(user.id===loggedInUser.id){

            return{

                ...user,

                name:name,

                email:email,

                phone:phone

            };

        }

        return user;

    });

    localStorage.setItem(

        "users",

        JSON.stringify(users)

    );

    // Update logged user

    const updatedUser={

        ...loggedInUser,

        name:name,

        email:email,

        phone:phone

    };

    localStorage.setItem(

        "loggedInUser",

        JSON.stringify(updatedUser)

    );

    profileMessage.innerHTML="✅ Profile Updated Successfully";

    profileMessage.style.color="green";

    setTimeout(()=>{

        window.location.href="profile.html";

    },1200);

});