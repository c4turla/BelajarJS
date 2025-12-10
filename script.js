// Ambil elemen
const nameInput = document.getElementById("productName");
const priceInput = document.getElementById("productPrice");
const addBtn = document.getElementById("addBtn");
const productList = document.getElementById("productList");

// Event: klik tombol Tambah
addBtn.addEventListener("click", () => {
    const name = nameInput.value;
    const price = priceInput.value;

    if (!name || !price) {
        alert("Nama dan harga harus diisi!");
        return;
    }

    // Buat elemen <li>
    const li = document.createElement("li");
    li.innerHTML = `
        <span>${name} - Rp${price}</span>
        <button class="deleteBtn">Hapus</button>
    `;

    // Tambahkan ke list
    productList.appendChild(li);

    // Bersihkan input
    nameInput.value = "";
    priceInput.value = "";

    // Event hapus
    li.querySelector(".deleteBtn").addEventListener("click", () => {
        li.remove();
    });
});
