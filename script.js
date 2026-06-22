function order(product){
    let message = "Bonjour, je veux commander : " + product;
    let url = "https://wa.me/261320723365?text=" + encodeURIComponent(message);
    window.open(url, "_blank");
}