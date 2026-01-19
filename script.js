function order(produk) {
    let pesan = `Hallo Kak, Saya Ingin Memesan ${produk}. Mohon info detailnya ya 😊`;
    let wa = "https://wa.me/628219928806?text=" + encodeURIComponent(pesan);
    window.open(wa, "_blank");
}
