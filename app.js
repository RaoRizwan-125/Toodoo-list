let btn = document.getElementById("btn");
let inp = document.getElementById("hello");
let unorder = document.getElementById("unorder");

let items = JSON.parse(localStorage.getItem("todos")) || [];

function save() {
    localStorage.setItem("todos", JSON.stringify(items));
}

function addItem(value) {
    let ele = document.createElement("li");
    ele.textContent = value;

    let cre = document.createElement("i");
    cre.className = "fa-solid fa-xmark";
    ele.appendChild(cre);

    cre.addEventListener("click", function () {
        ele.remove();
        items = items.filter(function (item) {
            return item !== value;
        });
        save();
    });

    unorder.appendChild(ele);
}

// page load par saved items dikhao
items.forEach(addItem);

btn.addEventListener("click", function () {
    let value = inp.value.trim();

    if (value === "") {
        alert("plz enter text");
        return;
    }

    items.push(value);
    save();
    addItem(value);
    inp.value = "";
});

let clearBtn = document.getElementById("clearBtn");


clearBtn.addEventListener("click", function () {
    items = [];
    unorder.innerHTML = "";
    localStorage.removeItem("todos");
});