function placeOrder() {
  let phone = "2348035756140"; // Replace with your mum’s number
  let message = "Hey, I want to place an order from Cakes By UJ!";
  let url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}
