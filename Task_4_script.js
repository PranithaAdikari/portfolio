let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {

    let taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        let li = document.createElement("li");

        li.innerHTML =
        `${task}
        <button onclick="deleteTask(${index})">
        Delete
        </button>`;

        taskList.appendChild(li);
    });
}

function addTask() {

    let input = document.getElementById("taskInput");

    if(input.value.trim() !== "") {

        tasks.push(input.value);

        saveTasks();
        renderTasks();

        input.value = "";
    }
}

function deleteTask(index) {

    tasks.splice(index, 1);

    saveTasks();
    renderTasks();
}

renderTasks();


const products = [

    {
        name: "Laptop",
        category: "electronics",
        price: 50000,
        rating: 4.5
    },

    {
        name: "Mobile",
        category: "electronics",
        price: 20000,
        rating: 4.2
    },

    {
        name: "T-Shirt",
        category: "fashion",
        price: 500,
        rating: 4.0
    },

    {
        name: "Shoes",
        category: "fashion",
        price: 1500,
        rating: 4.7
    }
];

function displayProducts() {

    let category =
        document.getElementById("categoryFilter").value;

    let sort =
        document.getElementById("sortOption").value;

    let filtered = products.filter(product => {

        return category === "all" ||
               product.category === category;
    });

    filtered.sort((a,b)=>{

        return a[sort] - b[sort];
    });

    let container =
        document.getElementById("productContainer");

    container.innerHTML = "";

    filtered.forEach(product => {

        container.innerHTML += `
        <div class="product">
            <h3>${product.name}</h3>
            <p>Category: ${product.category}</p>
            <p>Price: ₹${product.price}</p>
            <p>Rating: ${product.rating}</p>
        </div>
        `;
    });
}

displayProducts();