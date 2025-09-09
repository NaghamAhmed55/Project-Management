var productName = document.getElementById('productName');
var productPrice = document.getElementById('productPrice');
var productCategory = document.getElementById('productCategory');
var productdesc = document.getElementById('productdesc');
var searchInput = document.getElementById('searchInput');
var addbtn = document.getElementById('addbtn');
var updatebtn = document.getElementById('updatebtn');

var allProducts;
if (localStorage.getItem('AllProduct') == null) {
    allProducts = [];
} else {
    allProducts = JSON.parse(localStorage.getItem('AllProduct'));
    displayProduct();
}

//                     ADD

function addProduct() {
    if (validateProduct(productName.value, productPrice.value, productCategory.value, productdesc.value)) {
        product = {
            Name: productName.value,
            prise: productPrice.value,
            category: productCategory.value,
            desc: productdesc.value
        }
    }
    allProducts.push(product);
    localStorage.setItem('AllProduct', JSON.stringify(allProducts));
    clearProduct();
    displayProduct();
}

function clearProduct() {
    productName.value = null;
    productPrice.value = null;
    productCategory.value = null;
    productdesc.value = null;
}

//                  Display

function displayProduct() {
    var tableContent = ``;
    for (var i = 0; i < allProducts.length; i++) {
        tableContent += `<tr>
        <th>${i}</th>
        <th>${allProducts[i].Name}</th>
        <th>${allProducts[i].prise}</th>
        <th>${allProducts[i].category}</th>
        <th>${allProducts[i].desc}</th>
        <th><button onclick="setFormUpdate(${i})" class="btn btn-warning "> Update <i class="fas fa-pen"></i></button></th>
        <th><button onclick="deleteProduct(${i})" class="btn btn-danger "> Delete <i class="fas fa-trash"></i></th>
      </tr>`
        document.getElementById('demo').innerHTML = tableContent;
    }
}

//                 Delete

function deleteProduct(deleteIndex) {
    allProducts.splice(deleteIndex, 1);
    localStorage.setItem('AllProduct', JSON.stringify(allProducts));
    displayProduct();
}

//                 Search

function searchProduct() {
    var term = searchInput.value;
    var tableContent = ``;
    for (var i = 0; i < allProducts.length; i++) {
        if (allProducts[i].Name.toLowerCase().includes(term.toLowerCase()) == true) {
            tableContent += `<tr>
        <th>${i}</th>
        <th>${allProducts[i].Name}</th>
        <th>${allProducts[i].prise}</th>
        <th>${allProducts[i].category}</th>
        <th>${allProducts[i].desc}</th>
        <th><button onclick="setFormUpdate(${i})" class="btn btn-warning "> Update <i class="fas fa-pen"></i></button></th>
        <th><button onclick="deleteProduct(${i})" class="btn btn-danger "> Delete <i class="fas fa-trash"></i></th>
      </tr>`
        }
    }
    document.getElementById('demo').innerHTML = tableContent;
}


//                 Update

var UpdateIndex;
function setFormUpdate(i) {
    UpdateIndex = i;
    addbtn.classList.add('d-none');
    updatebtn.classList.remove('d-none');
    productName.value = allProducts[i].Name;
    productPrice.value = allProducts[i].prise;
    productCategory.value = allProducts[i].category;
    productdesc.value = allProducts[i].desc;
}

function updateProduct() {
    allProducts[UpdateIndex].Name = productName.value;
    allProducts[UpdateIndex].prise = productPrice.value;
    allProducts[UpdateIndex].category = productCategory.value;
    allProducts[UpdateIndex].desc = productdesc.value;
    displayProduct();
    localStorage.setItem('AllProduct', JSON.stringify(allProducts));
    clearProduct();
    addbtn.classList.remove('d-none');
    updatebtn.classList.add('d-none');
}

//                         validation

function validateProduct(name, price, category, desc) {
    if (name.trim() === "" || name.length < 2) {
        alert(" Product name must be at least 3 characters.");
        return false;
    }

    if (isNaN(price) || price <= 0) {
        alert(" Price must be a number greater than 0.");
        return false;
    }

    if (category.trim() === "") {
        alert(" Please select a product category.");
        return false;
    }

    if (desc.trim().length < 3) {
        alert(" Description must be at least 3 characters long.");
        return false;
    }

    return true;
}
