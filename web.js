fetch('https://dummyjson.com/products')
  .then(res => res.json())
  .then(res => {
    var getData = document.getElementById('getData');

    for (var i = 0; i < res.products.length; i++) {
      getData.innerHTML += `
        <div class="card m-2" style="width: 18rem; cursor: pointer;" onclick="card1(${res.products[i].id})">
          <img src="${res.products[i].thumbnail}" class="card-img-top" alt="${res.products[i].title}" style="width: 100%; height: 180px; object-fit: cover;">
          <div class="card-body">
            <h5 class="card-title">Price: $${res.products[i].price}</h5>
            <p class="card-text">${res.products[i].description}</p>
          </div>
        </div>
      `;
    }
  });

function card1(id) {
  window.location.href = './product.html?productdetails=' + id;
}