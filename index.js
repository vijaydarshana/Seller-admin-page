// Write your code below:
function handleFormSubmit(event) {
    event.preventDefault();
    const userDetails = {
        username: event.target.username.value,
        email: event.target.email.value,
        phone: event.target.phone.value,
    };
    axios.post(
        "https://crudcrud.com/api/31973e16ea144946aff4e61f740e1913/appointmentData", userDetails
    ).then((response) => {
        displayUserOnScreen(response.data);
    }).catch((err) => console.log("Error adding User", err));
    document.getElementById("username").value = "";
    document.getElementById("email").value = "";
    document.getElementById("phone").value = "";
}

function displayUserOnScreen(userDetails) {
    //const userList = document.querySelector("ul");
      let listId = "";
    switch (userDetails.phone) { // using phone as category
        case "Movie": listId = "movie-list"; break;
        case "Fuel": listId = "fuel-list"; break;
        case "Food": listId = "food-list"; break;
        case "Electricity": listId = "electricity-list"; break;
        default: return;
    }
    const userList = document.getElementById(listId);
    if (!userList) return;
    const userItem = document.createElement("li");
    userItem.textContent = `${userDetails.username}-${userDetails.email}-${userDetails.phone}`;
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    userItem.appendChild(deleteBtn);
    deleteBtn.addEventListener("click", function () {
        axios.delete(
            `https://crudcrud.com/api/31973e16ea144946aff4e61f740e1913/appointmentData/${userDetails._id}`
        ).then(() => userList.removeChild(userItem)).catch((err) => console.log(err));
    });
    const editbtn = document.createElement("button");
    editbtn.textContent = "Edit";
    userItem.appendChild(editbtn);
    editbtn.addEventListener("click", function () {
        document.getElementById("username").value = userDetails.username;
        document.getElementById("email").value = userDetails.email;
        document.getElementById("phone").value = userDetails.phone;
        axios.delete(`https://crudcrud.com/api/31973e16ea144946aff4e61f740e1913/appointmentData/${userDetails._id}`)
            .then(() => userList.removeChild(userItem))
            .catch((err) => console.log(err));
    });
    userList.appendChild(userItem);
    
}

// Do not touch the code below
//module.exports = handleFormSubmit;
