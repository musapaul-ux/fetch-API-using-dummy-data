
let userCount = 0;
async function getUsers() {
    try {
        const res = await fetch("https://dummyjson.com/users");

        if (!res.ok) {
            throw new Error("Error fetching users");
        }
        const data = await res.json();

        const totalUsers = data.users.length;
        document.getElementById("userCount").textContent = totalUsers;

       const totalAge =  data.users.reduce((accumulator, currentUser) =>{
            return accumulator + Number(currentUser.age);
        },0);
        document.getElementById("avgAge").textContent = (totalAge / totalUsers).toFixed(2);
      
        const totalWeight = data.users.reduce((accumulator, currentUser) => {
            return accumulator + currentUser.weight;
        },0);

        document.getElementById("avgWeight").textContent = (totalWeight/totalUsers).toFixed(2)

        const table = document.getElementById("usersTable")

        for (const user of data.users) {
            const row = document.createElement("tr")

            row.innerHTML = `
            <td>${user.firstName} ${user.lastName}</td>
            <td>${user.age}</td>
            <td>${user.gender}</td>
            <td>${user.email}</td>
            <td>${user.phone}</td>
            <td>${user.weight}</td>
            <td>${user.eyeColor}</td>
            <td>${user.hair.type}</td>
            <td>${user.hair.color}</td>
            `
            table.appendChild(row)

        }
    } catch (e) {
        console.log(e.message);
    }
}
getUsers();


async function createUser() {
    try {
        const res = await fetch("https://dummyjson.com/users/add", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                firstName: "Alex",
                lastName: "Paulino",
                age: 28,
                email: "alex.paulino@example.com"
            })
        });

        const data = await res.json();
        console.log(data);

    } catch (err) {
        console.log(err.message);
    }
}

createUser();