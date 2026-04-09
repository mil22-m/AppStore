fetch("http://localhost:8000/api/products/")
  .then(res => res.json())
  .then(data => {

    data.forEach(product => {

      const card = document.createElement("article");

      const img = document.createElement("img");
      img.src = product.images;

      const title = document.createElement("h3");
      title.textContent = product.title;

      const price = document.createElement("p");
      price.textContent = "$" + product.price;

      card.appendChild(img);
      card.appendChild(title);
      card.appendChild(price);

      // 🔥 AQUÍ SEPARAS POR CATEGORÍA
      let container;

      if (product.category_id === 1) {
        container = document.getElementById("Accesorios");
      } 
      else if (product.category_id === 2) {
        container = document.getElementById("Blusas");
      } 
      else if (product.category_id === 3) {
        container = document.getElementById("Faldas");
      }
      else if (product.category_id === 4) {
        container = document.getElementById("Hoddies");
      }
      else if (product.category_id === 5) {
        container = document.getElementById("Jeans");
      }
      else if (product.category_id === 6) {
        container = document.getElementById("Vestidos");
      }
      else if (product.category_id === 7) {
        container = document.getElementById("Conjuntos");
      }





      if (container) {
        container.appendChild(card);
      }

    });

  });