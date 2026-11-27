
let products = document.getElementById('products');
let responseStatus = document.getElementById('responseStatus');

async function fetchProducts() {
    try {
        responseStatus.innerHTML = 'Loading products...';
        let result = await fetch('https://dummyjson.com/products');
        let data = await result.json();

        console.log(data.products);
        data.products.forEach((product) => {
            products.innerHTML += `
                <div class="product-card">

                    <img src="${product.thumbnail}" alt="${product.title}">

                    <p class="product-name">
                        ${product.title}
                    </p>

                    <p class="product-category">
                        ${product.category}
                    </p>

                    <p class="product-price">
                        $${product.price}
                    </p>

                    <p class="product-description">
                        ${product.description}
                    </p>

                </div>
            `;
        });

        responseStatus.innerHTML =
            `Berhasil menampilkan ${data.products.length} produk!`;

    } catch (error) {
        console.error('Error:', error);

        responseStatus.innerHTML =
            'Gagal mengambil data produk. Periksa koneksi internet!';
    }
}

fetchProducts();
