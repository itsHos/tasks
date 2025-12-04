let Base = 20;
let PerKM = 6.5;
let Night = 10 / 100;
let PromoCode = 10 / 100;
let Vat = 14 / 100;
let km = 0;
let total = 0;
let NightStatue = false;

let discount = 0;
function calculateFare() {
  total = 0;
  discount = 0;
  NightStatue = false;
  promocodeStatue = false;

  km = Number(document.getElementById("kmInput").value);
  let userPromo = document.getElementById("promoCode").value;
  if (km <= 0) {
    console.log("Please enter a valid km");
    return;
  }
  total = Base + km * PerKM;

  console.log("Distance:", km);
  console.log("Base Fare:", Base);
  console.log("Rate x KM:", km * PerKM);

  if (NightStatue == false) {
    NightStatue = true;
    let addition = total * Night;
    total = total + addition;
    console.log("Night addition " + addition);
  } else if (NightStatue == true) {
    NightStatue = false;
  }

  if (userPromo === "SAVE10") {
    discount = total * PromoCode;
    total = total - discount;
    console.log(`your discount: ${discount}`);
  } else if (userPromo !== "") {
    console.log("Wrong Promo Code");
  }
  let tax = total * Vat;
  total = total + tax;
  console.log("your Vat: " + tax.toFixed(2));

  console.log("Total Fainal: " + total.toFixed(2));
}
