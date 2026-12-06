const input = document.querySelector("#input-tugas");
const btnTambah = document.querySelector("#btn-tambah");
const pesanError = document.querySelector("#pesan-error");
const daftar = document.querySelector("#daftar");

let daftarTugas = JSON.parse(localStorage.getItem("tugas")) || [];

function simpan() {
    localStorage.setItem("tugas", JSON.stringify(daftarTugas));
}

function tampilkan() {
    daftar.innerHTML = "";
    daftarTugas.forEach((tugas, index) => {
        const item = document.createElement("li");
        const teks = document.createElement("span");
        teks.textContent = tugas.teks;
        if (tugas.selesai) item.classList.add("selesai");

        item.addEventListener("click", () => {
            daftarTugas[index].selesai = !daftarTugas[index].selesai;
            simpan();
            tampilkan();
        });

        const btnHapus = document.createElement("button");
        btnHapus.textContent = "Hapus";
        btnHapus.addEventListener("click", (e) => {
            e.stopPropagation();
            daftarTugas.splice(index, 1);
            simpan();
            tampilkan();
        });

        item.appendChild(teks);
        item.appendChild(btnHapus);
        daftar.appendChild(item);
    });
}

btnTambah.addEventListener("click", () => {
    const teks = input.value.trim();
    if (teks === "") {
        pesanError.textContent = "Tugas tidak boleh kosong!";
        return;
    }
    pesanError.textContent = "";
    daftarTugas.push({ teks: teks, selesai: false });
    simpan();
    tampilkan();
    input.value = "";
});

tampilkan();