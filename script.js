let products =
JSON.parse(localStorage.getItem("phones")) || [];

displayProducts();

function displayProducts(){

let container =
document.getElementById("products");

container.innerHTML="";

let search =
document.getElementById("searchInput").value
.toLowerCase();

let brand =
document.getElementById("brandFilter").value;

let maxPrice =
document.getElementById("priceFilter").value;

products.forEach(product=>{

if(
(!brand || product.brand===brand)
&&
product.price<=maxPrice
&&
product.name.toLowerCase()
.includes(search)
){

container.innerHTML += `
<div class="card">

<img src="${product.images[0]}">

<div class="card-content">

<h3>${product.name}</h3>

<p>${product.description}</p>

<div class="price">
${product.price} €
</div>

<button>
Acheter
</button>

</div>

</div>
`;
}

});
}

document
.getElementById("searchInput")
.addEventListener("input",displayProducts);

document
.getElementById("brandFilter")
.addEventListener("change",displayProducts);

document
.getElementById("priceFilter")
.addEventListener("input",function(){

document.getElementById("priceValue")
.innerText=this.value+" €";

displayProducts();

});