let keranjang = [];

// 1. Fungsi menambah harga ke daftar (tanpa pop-up)
function tambahKeKeranjang() {
    const input = document.getElementById('inputHarga');
    const harga = parseInt(input.value);

    if (isNaN(harga) || harga <= 0) {
        alert("Masukkan harga barang yang benar ya!");
        return;
    }

    // Masukkan ke array keranjang
    keranjang.push(harga);
    
    // Update tampilan daftar di layar
    updateDaftar();

    // Bersihkan input
    input.value = "";
    input.focus();
}

// 2. Fungsi mengupdate list belanjaan di HTML
function updateDaftar() {
    const listDiv = document.getElementById('daftarBelanja');
    listDiv.innerHTML = "<strong>Daftar Barang:</strong><br>";
    
    keranjang.forEach((item, index) => {
        listDiv.innerHTML += `${index + 1}. Rp ${item.toLocaleString()}<br>`;
    });
}

// 3. Fungsi hitung total dan diskon
function hitungFinal() {
    if (keranjang.length === 0) {
        alert("Keranjang masih kosong, Sultan!");
        return;
    }

    const totalAwal = keranjang.reduce((a, b) => a + b, 0);
    const isMember = document.getElementById('checkMember').checked;
    const divHasil = document.getElementById('hasil');
    
    let diskon = 0;
    if (totalAwal >= 500000 || isMember) {
        diskon = totalAwal * 0.1; // Diskon 10%
    }

    const totalAkhir = totalAwal - diskon;

    // Tampilkan Hasil
    divHasil.style.display = "block";
    divHasil.innerHTML = `
        <strong>Struk Belanja:</strong><br>
        Total Awal: Rp ${totalAwal.toLocaleString()}<br>
        Diskon: <span style="color:red">- Rp ${diskon.toLocaleString()}</span><br>
        <hr>
        <strong style="font-size: 1.2em;">Total Bayar: Rp ${totalAkhir.toLocaleString()}</strong>
    `;
}

// 4. Fungsi Reset
function resetKasir() {
    keranjang = [];
    document.getElementById('daftarBelanja').innerHTML = '<small style="color: #888;">Keranjang kosong...</small>';
    document.getElementById('hasil').style.display = "none";
    document.getElementById('checkMember').checked = false;
}