const ArrayOfCart = new Map();
let Data = [];
let FilterArray = [];
function RenderProducts(products) {
  const grid = $("#product_cart_grid");
  const row = $(`<div class='row'> </div>`);
  grid.append(row);
  products.forEach((product) => {
    const card = $(`
          <div class="col-12 col-sm-6 col-lg-3 mb-4" data-name="${product.name.toLowerCase()}">
            <div class="card h-100">
              <img src="${
                product.image
              }" class="card-img-top product-img" alt="${
      product.name
    }" style="cursor: pointer;">
              <div class="card-body">
                <h5 class="card-title">${product.name}</h5>
                <p class="card-text">$${product.price}</p>
                <button data-name="${product.name.toLowerCase()}" id="add_${product.name.toLowerCase()}_to_cart" class="btn btn-primary add-to-cart">Add to Cart</button>
                <button  data-name="${product.name.toLowerCase()}" id="remove_${product.name.toLowerCase()}_from_cart" class="btn btn-danger btn-sm float-end remove-card
                 ${
                   ArrayOfCart.has(product.name.toLowerCase()) ? "" : "hidden"
                 }">Remove</button>
              </div>
            </div>
          </div>
        `);

    row.append(card);
  });
}

function ToGetProduct() {
  $.get("/products.json", function (data) {
    Data = data;
    FilterArray = data;
    for (let i = 0; i < data.length; ) {
      const d = data.slice(i, i + 4);
      RenderProducts(d);
      i = i + 4;
    }
  });
}

$(document).ready(function () {
  ToGetProduct();
  $("#search_button").on("click", function () {
    const search_term = $("#search_bar").val();
    FilterArray = Data.filter((val) =>
      val["name"].toLowerCase().includes(search_term)
    );
    $("#product_cart_grid").empty();
    for (let i = 0; i < FilterArray.length; ) {
      const d = FilterArray.slice(i, i + 4);
      RenderProducts(d);
      i = i + 4;
    }
  });
  $(document).on("click", ".add-to-cart", function () {
    if (ArrayOfCart.has($(this).attr("data-name"))) {
      let count = ArrayOfCart.get($(this).attr("data-name"));
      ArrayOfCart.set($(this).attr("data-name"), ++count);
    } else {
      ArrayOfCart.set($(this).attr("data-name"), 1);
    }
    let lenght = 0;
    ArrayOfCart.forEach((value) => {
      lenght += value;
    });
    $("#cart-count").text(lenght);
    $("#product_cart_grid").empty();
    for (let i = 0; i < FilterArray.length; ) {
      const d = FilterArray.slice(i, i + 4);
      RenderProducts(d);
      i = i + 4;
    }
  });

  $(document).on("click", ".remove-card", function () {
    const name = $(this).attr("data-name");

    if (ArrayOfCart.has(name)) {
      let count = ArrayOfCart.get(name) - 1;
      if (count <= 0) {
        ArrayOfCart.delete($(this).attr("data-name"));
      } else {
        ArrayOfCart.set($(this).attr("data-name"), count);
      }
    }

    let lenght = 0;
    ArrayOfCart.forEach((value) => {
      lenght += value;
    });
    $("#cart-count").text(lenght);
    $("#product_cart_grid").empty();
    for (let i = 0; i < FilterArray.length; ) {
      const d = FilterArray.slice(i, i + 4);
      RenderProducts(d);
      i = i + 4;
    }
  });
});
