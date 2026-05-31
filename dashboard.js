// Check Login

function login(){

    const username =
    document.getElementById("username").value;

    const password =
    document.getElementById("password").value;

    if(
        username === "admin" &&
        password === "admin123"
    ){
        localStorage.setItem(
            "isLoggedIn",
            "true"
        );

        window.location.href =
        "dashboard.html";
    }
    else{
        alert("Invalid Login");
    }
}

let items =
JSON.parse(
localStorage.getItem("services")
) || [];

function saveItems(){

localStorage.setItem(
"services",
JSON.stringify(items)
);

}

function addItem(){

let title =
document.getElementById("title").value;

let category =
document.getElementById("category").value;

let image =
document.getElementById("image").value;

let description =
document.getElementById("description").value;

if(
title === "" ||
category === "" ||
image === "" ||
description === ""
){
alert("Fill all fields");
return;
}

items.push({
title,
category,
image,
description
});

saveItems();

displayItems(document.getElementById("totalItems").innerText = items.length);

document.getElementById("title").value="";
document.getElementById("category").value="";
document.getElementById("image").value="";
document.getElementById("description").value="";
}

function displayItems(list = items){

    let output = "";

    list.forEach((item, index) => {

        output += `
        <div class="card">

            <img src="${item.image}">

            <h3>${item.title}</h3>
            <p>${item.category}</p>
            <p>${item.description}</p>

            <button onclick="editItem(${index})">Edit</button>
            <button onclick="deleteItem(${index})">Delete</button>

        </div>
        `;
    });

    document.getElementById("output").innerHTML = output;

    // UPDATE STATS
    document.getElementById("totalItems").innerText = items.length;
}

function deleteItem(index){

items.splice(index,1);

saveItems();

displayItems();

}

function searchItem(){

let keyword =
document.getElementById("search")
.value.toLowerCase();

let filtered =
items.filter(item =>

item.title.toLowerCase()
.includes(keyword)

||

item.category.toLowerCase()
.includes(keyword)

);

displayItems(filtered);

}

function logout(){

localStorage.removeItem(
"isLoggedIn"
);

window.location.href =
"admin.html";

}

displayItems();
// Load data from LocalStorage or empty array
let items = JSON.parse(localStorage.getItem("items")) || [];

displayItems();

// ================= ADD ITEM =================
function addItem() {

    let title = document.getElementById("title").value;
    let category = document.getElementById("category").value;
    let image = document.getElementById("image").value;
    let description = document.getElementById("description").value;

    if(title === "" || category === "" || image === "" || description === ""){
        alert("Please fill all fields");
        return;
    }

    let newItem = {
        title,
        category,
        image,
        description
    };

    items.push(newItem);
    localStorage.setItem("items", JSON.stringify(items));

    clearForm();
    displayItems();
}

// ================= DISPLAY ITEMS =================
function displayItems(list = items){

    let output = "";

    list.forEach((item, index) => {
        output += `
        <div class="card">
            <img src="${item.image}" alt="">
            <h3>${item.title}</h3>
            <p><b>${item.category}</b></p>
            <p>${item.description}</p>

            <button onclick="deleteItem(${index})">
                Delete
            </button>
        </div>
        `;
    });

    document.getElementById("output").innerHTML = output;
}

// ================= DELETE ITEM =================
function deleteItem(index){

    items.splice(index, 1);

    localStorage.setItem("items", JSON.stringify(items));

    displayItems();
}

// ================= SEARCH =================
function searchItems(){

    let keyword = document.getElementById("search").value.toLowerCase();

    let filtered = items.filter(item =>
        item.title.toLowerCase().includes(keyword) ||
        item.category.toLowerCase().includes(keyword)
    );

    displayItems(filtered);
}

// ================= FILTER =================
function filterItems(){

    let category = document.getElementById("filter").value;

    if(category === "all"){
        displayItems(items);
        return;
    }

    let filtered = items.filter(item =>
        item.category === category
    );

    displayItems(filtered);
}

// ================= CLEAR FORM =================
function clearForm(){
    document.getElementById("title").value = "";
    document.getElementById("category").value = "";
    document.getElementById("image").value = "";
    document.getElementById("description").value = "";
}
function toggleDarkMode(){
    document.body.classList.toggle("dark");
}