function addProduct(){

let name =
document.getElementById("name").value;

let brand =
document.getElementById("brand").value;

let price =
document.getElementById("price").value;

let description =
document.getElementById("description").value;

let files =
document.getElementById("images").files;

let readers = [];
let images = [];

for(let i=0;i<files.length;i++){

let reader = new FileReader();

reader.onload=function(e){

images.push(e.target.result);

if(images.length===files.length){

let products =
JSON.parse(
localStorage.getItem("phones")
) || [];

products.push({

name:name,
brand:brand,
price:price,
description:description,
images:images

});

localStorage.setItem(
"phones",
JSON.stringify(products)
);

alert("Produit ajouté");

window.location="index.html";

}

};

reader.readAsDataURL(files[i]);

}

}