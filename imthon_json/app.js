let users = document.getElementById("users");
let post = document.getElementById("post");
let search = document.getElementById("search");
let sortedUsers = document.getElementById("sortedUsers");
let sortedPrice = document.getElementById("sortedPrice");

let allProducts = [];

async function getProducts() {
  let response = await fetch("http://localhost:3000/product");
  allProducts = await response.json();
  renderProducts(allProducts);
}

getProducts();

search.addEventListener("input", (e) => {
  let value = e.target.value.toLowerCase();
  let searchedData = allProducts.filter((item) => {
    return item.name.toLowerCase().includes(value);
  });
  renderProducts(searchedData);
});

sortedUsers.addEventListener("change", (e) => {
  let examdata = [...allProducts];

  let sortedData =
    e.target.value === "all"
      ? allProducts
      : examdata.sort((a, b) => {
          if (e.target.value === "A-Z") {
            return a.name.localeCompare(b.name);
          } else if (e.target.value === "Z-A") {
            return b.name.localeCompare(a.name);
          }
        });

  renderProducts(sortedData);
});

sortedPrice.addEventListener("change", (e) => {
  let examdata = [...allProducts];

  let sortedData =
    e.target.value === "all"
      ? allProducts
      : examdata.sort((a, b) => {
          if (e.target.value === "arzon") {
            return Number(a.price) - Number(b.price);
          } else if (e.target.value === "qimmat") {
            return Number(b.price) - Number(a.price);
          }
        });

  renderProducts(sortedData);
});

function renderProducts(data) {
  users.innerHTML = "";

  data.forEach((item) => {
    let box = document.createElement("div");
    box.innerHTML = `
     <div id="card">
      <img id="imgg" width="300" src="${item.img}" alt="${item.name}">
      <h3 id="h3">${item.name}</h3>
      <p id="haqida">Narxi: 💵${item.price} so'm</p>
      <p id="haqida">Reyting: ⭐${item.raiting}</p>
      <p id="haqida">Yili: ${item.yili}</p>
      <button class="edit">Edit</button>
      <button class="delete">Delete</button>
     </div>
    `;

    let editBtn = box.querySelector(".edit");
    let deleteBtn = box.querySelector(".delete");

    editBtn.addEventListener("click", () => {
      editProduct(item.id);
    });

    deleteBtn.addEventListener("click", () => {
      deleteProduct(item.id);
    });

    users.appendChild(box);
  });
}

async function deleteProduct(id) {
  let response = await fetch("http://localhost:3000/product/" + id, {
    method: "DELETE",
  });

  if (response.ok) {
    getProducts();
  }
}

async function editProduct(id) {
  let editProductInfo = {
    name: prompt("O'zgargan nomi"),
    img: prompt("O'zgargan rasm havolasi"),
    price: prompt("O'zgargan narxi"),
    raiting: prompt("O'zgargan reytingi"),
    yili: prompt("O'zgargan yili"),
  };

  let response = await fetch("http://localhost:3000/product/" + id, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(editProductInfo),
  });

  if (response.ok) {
    getProducts();
  }
}

post.addEventListener("click", () => {
  createProduct();
});

async function createProduct() {
  let createProductInfo = {
    name: prompt("Mahsulot nomi"),
    img: prompt("Rasm havolasi"),
    price: prompt("Narxi"),
    raiting: prompt("Reytingi"),
    yili: prompt("Yili"),
  };

  let response = await fetch("http://localhost:3000/product", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(createProductInfo),
  });

  if (response.ok) {
    getProducts();
  } else {
    alert("Xatolik");
  }
}
