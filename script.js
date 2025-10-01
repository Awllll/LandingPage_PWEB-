const textArray = ["Freshy Drink", "Segar & Sehat", "100% Alami"];
let i = 0, j = 0, isDeleting = false;

function typeEffect() {
  let currentText = textArray[i];

  if (!isDeleting) {
    $("#typing-text").text(currentText.substring(0, j++));
    if (j > currentText.length) {
      isDeleting = true;
      setTimeout(typeEffect, 2000);
      return;
    }
  } else {
    $("#typing-text").text(currentText.substring(0, j--));
    if (j < 0) {
      isDeleting = false;
      i = (i + 1) % textArray.length;
      j = 0;
    }
  }

  let speed = isDeleting ? 200 : 300; 
  setTimeout(typeEffect, speed);
}
typeEffect();

$(document).ready(function(){
  $(".product-img").hover(
    function(){
      $(this).css("transform", "scale(1.05)");
      $(this).css("transition", "0.3s ease-in-out");
    }, 
    function(){
      $(this).css("transform", "scale(1)");
    }
  );
});


$("#orderForm").on("submit", function(e) {
  e.preventDefault();
  const name = $("#name").val();
  const product = $("#product").val();
  const quantity = $("#quantity").val();

  const message = `Halo FreshyDrink, saya ${name} ingin pesan ${product} sebanyak ${quantity}.`;
  const whatsappUrl = `https://wa.me/6282213156539?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank");
});
