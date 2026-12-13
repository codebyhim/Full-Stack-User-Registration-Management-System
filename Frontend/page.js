let form = document.getElementsByTagName("form")[0];

form.addEventListener("submit", async function (e) {
    e.preventDefault();
    let name = document.getElementById("fullname").value; 
    let email = document.getElementById("email").value;
    let pwd = document.getElementById("password").value;

    let userObj = {name, email, pwd};             // js object
    // now at this point, i can send my data to server.

    try {
        let res = await fetch("http://localhost:3000/addUser", {
            method : "POST",
            headers : {
                "Content-Type" : "application/json"
            },
            body : JSON.stringify(userObj)         // json object
        });

        if(res.ok == false) {
            throw new Error("Something went wrong in first promise of july 9");
        }
        let result = await res.json();
        console.log(result);
        form.reset()
    }
    catch(error) {
        console.log(error);
    }
})

let tbody = document.getElementsByTagName("tbody")[0];

function displayTable(arr) {
    tbody.innerHTML = null
    for(let i=0;i< arr.length;i++) {
        displayRow(arr[i]);
    }
}

function displayRow(obj) {
    let tr = document.createElement("tr");
    
    let td1 = document.createElement("td");
    td1.innerHTML = obj.id
    let td2 = document.createElement("td");
    td2.innerHTML = obj.name 
    let td3 = document.createElement("td");
    td3.innerHTML = obj.email
    let td4 = document.createElement("td");
    td4.innerHTML = obj.pwd;

    tr.append(td1, td2, td3, td4);
    tbody.append(tr);
}


let btn = document.getElementById("btn");
btn.addEventListener("click", async function(e) {
    let res = await fetch("http://localhost:3000/");
    let result = await res.json();

    console.log(result);
    displayTable(result);
})