var productId = window.location.search.split("=")[1];

console.log(productId);

fetch(`https://dummyjson.com/products/${productId}`)
.then(res => res.json())
.then(data => {

    document.getElementById("productDetails").innerHTML = `

        <div class="row">

            <div class="col-md-6">

                <img src="${data.thumbnail}" class="img-fluid">

            </div>

            <div class="col-md-6">

                <h1>${data.title}</h1>

                <h3>$${data.price}</h3>

                <p>${data.description}</p>

                <h5>Brand : ${data.brand}</h5>

                <h5>Category : ${data.category}</h5>

                <h5>Rating : ${data.rating}</h5>

                <h5>Stock : ${data.stock}</h5>

                <button class="btn btn-danger">
                    Buy Now
                </button>

            </div>

        </div>

    `;

});