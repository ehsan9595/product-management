
// DOM

const getBtn = document.getElementById("getBtn");
const postBtn = document.getElementById("postBtn");
const patchBtn = document.getElementById("patchBtn");
const putBtn = document.getElementById("putBtn");
const deleteBtn = document.getElementById("deleteBtn");

const name = document.getElementById("name");
const price = document.getElementById("price");
const productId = document.getElementById("productId");
const stock = document.getElementById("stock");

const productList = document.getElementById("productList");
const message = document.getElementById("message");
const count = document.getElementById("count");

const api = "https://dummyjson.com/products";


// GET

async function getProducts() {

    let response = await fetch(api);

    let data = await response.json();

    count.textContent = data.products.length;

    productList.textContent = "";

    for (let i = 0; i < data.products.length; i++) {

        productList.textContent +=
            data.products[i].id + " - " +
            data.products[i].title + " - " +
            data.products[i].price + " $\n";

    }
}


// POST

async function createProduct() {

    let newProduct = {
        title: name.value,
        price: Number(price.value),
        stock: Number(stock.value)
    };

    let response = await fetch(api + "/add", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(newProduct)

    });

    if (response.ok) {
        message.textContent = "محصول ثبت شد";
    } else {
        message.textContent = "خطا در ثبت محصول";
    }
}


// PATCH

async function updateStock() {

    let id = productId.value;

    let updatedProduct = {
        stock: Number(stock.value)
    };

    let response = await fetch(`${api}/${id}`, {

        method: "PATCH",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(updatedProduct)

    });

    if (response.ok) {
        message.textContent = "موجودی تغییر کرد";
    } else {
        message.textContent = "خطا در تغییر موجودی";
    }
}


// PUT

async function editProduct() {

    let id = productId.value;

    let editedProduct = {
        title: name.value,
        price: Number(price.value),
        stock: Number(stock.value)
    };

    let response = await fetch(`${api}/${id}`, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(editedProduct)

    });

    if (response.ok) {
        message.textContent = "محصول ویرایش شد";
    } else {
        message.textContent = "خطا در ویرایش محصول";
    }
}


// DELETE

async function deleteProduct() {

    let id = productId.value;

    let response = await fetch(`${api}/${id}`, {

        method: "DELETE"

    });

    if (response.ok) {
        message.textContent = "محصول حذف شد";
    } else {
        message.textContent = "خطا در حذف محصول";
    }
}


// EVENTS

getBtn.addEventListener("click", getProducts);

postBtn.addEventListener("click", createProduct);

patchBtn.addEventListener("click", updateStock);

putBtn.addEventListener("click", editProduct);

deleteBtn.addEventListener("click", deleteProduct);
