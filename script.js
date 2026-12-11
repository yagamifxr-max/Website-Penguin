const menu = [
  {
    nama: "Ramen Badai Salju",
    kategori: "makanan",
    emoji: "🍜",
    harga: 32000,
    deskripsi: "Mi kenyal, kuah hangat, telur."
  },
  {
    nama: "Nasi Goreng Penguin",
    kategori: "makanan",
    emoji: "🍛",
    harga: 28000,
    deskripsi: "Nasi goreng gurih dengan telur."
  },
  {
    nama: "Salmon Roll Nandutdutdut",
    kategori: "makanan",
    emoji: "🍣",
    harga: 35000,
    deskripsi: "Sushi salmon favorit si abu-abu."
  },
  {
    nama: "Burger Kutub",
    kategori: "makanan",
    emoji: "🍔",
    harga: 30000,
    deskripsi: "Burger hangat buat isi tenaga."
  },
  {
    nama: "Sup Krim Aurora",
    kategori: "makanan",
    emoji: "🥣",
    harga: 24000,
    deskripsi: "Sup lembut dengan roti panggang."
  },
  {
    nama: "Toast Keju Gletser",
    kategori: "makanan",
    emoji: "🥪",
    harga: 22000,
    deskripsi: "Roti panggang dengan keju meleleh."
  },
  {
    nama: "Kentang Wedges Salju",
    kategori: "camilan",
    emoji: "🍟",
    harga: 18000,
    deskripsi: "Kentang renyah berbumbu."
  },
  {
    nama: "Nugget Laut",
    kategori: "camilan",
    emoji: "🐟",
    harga: 19000,
    deskripsi: "Nugget ikan dengan saus spesial."
  },
  {
    nama: "Pancake Sarang Penguin",
    kategori: "camilan",
    emoji: "🥞",
    harga: 21000,
    deskripsi: "Pancake lembut siram madu."
  },
  {
    nama: "Donat Bola Salju",
    kategori: "camilan",
    emoji: "🍩",
    harga: 15000,
    deskripsi: "Donat empuk bertabur gula."
  },
  {
    nama: "Cokelat Panas Aurora",
    kategori: "minuman",
    emoji: "☕",
    harga: 18000,
    deskripsi: "Cokelat hangat pakai marshmallow."
  },
  {
    nama: "Susu Vanilla Salju",
    kategori: "minuman",
    emoji: "🥛",
    harga: 14000,
    deskripsi: "Susu vanilla, bisa hangat atau dingin."
  }
];

const menuGrid = document.querySelector("#menu-grid");
const cartCount = document.querySelector("#cart-count");
const toast = document.querySelector("#toast");
const filterButtons = document.querySelectorAll(".filter");

let jumlahKeranjang = 0;
let timerToast;

function tampilkanMenu(kategori = "semua") {
  const daftarMenu = menu.filter((item) => {
    return kategori === "semua" || item.kategori === kategori;
  });

  menuGrid.innerHTML = daftarMenu.map((item) => `
    <article class="menu-card">
      <div class="food" aria-hidden="true">${item.emoji}</div>
      <div>
        <h3>${item.nama}</h3>
        <p>${item.deskripsi}</p>
        <div class="menu-bottom">
          <strong>Rp${item.harga.toLocaleString("id-ID")}</strong>
          <button
            class="add-button"
            type="button"
            data-nama="${item.nama}"
          >
            + Tambah
          </button>
        </div>
      </div>
    </article>
  `).join("");
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    tampilkanMenu(button.dataset.filter);
  });
});

menuGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".add-button");
  if (!button) return;

  jumlahKeranjang += 1;
  cartCount.textContent = jumlahKeranjang;

  toast.textContent = `${button.dataset.nama} masuk keranjang!`;
  toast.classList.add("show");

  clearTimeout(timerToast);
  timerToast = setTimeout(() => {
    toast.classList.remove("show");
  }, 2000);
});

tampilkanMenu();