const form = document.getElementById("appointmentForm");
const usersList = document.getElementById("users");

async function loadUsers() {
try {
const response = await fetch("/users");
const users = await response.json();


    usersList.innerHTML = "";

    users.forEach(function(user) {
        const li = document.createElement("li");

        li.innerHTML =
            user.name +
            " | " +
            user.email +
            " | " +
            user.phone +
            ' <button onclick="deleteUser(' +
            user.id +
            ')">Delete</button>';

        usersList.appendChild(li);
    });
} catch (error) {
    console.log(error);
}


}

form.addEventListener("submit", async function(e) {
e.preventDefault();


const user = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value
};

try {
    await fetch("/users", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(user)
    });

    form.reset();
    loadUsers();
} catch (error) {
    console.log(error);
}


});

async function deleteUser(id) {
try {
await fetch("/users/" + id, {
method: "DELETE"
});


    loadUsers();
} catch (error) {
    console.log(error);
}


}

loadUsers();
