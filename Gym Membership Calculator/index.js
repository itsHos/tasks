let month = 350;
let Discount6 = 10 / 100;
let Discount12 = 15 / 100;
let PersonalTraning = 200;
let PersonalTraningStatue = false;
let Vat = 14 / 100;
let Months = 0;
let total = Months * month;
let Discount = 0;
function calalateGym() {
  Months = Number(document.getElementById("monthsInput").value);
  total = Months * month;

  if (Months <= 0) {
    console.log("wrong Value");
  } else if (Months < 6) {
    total = Months * month;
    console.log("Total: " + total);
  } else if (Months >= 6 && Months < 12) {
    Discount = total * Discount6;
    total = total - Discount;
    console.log("your discount: " + Discount);
    console.log("Total after Discount: " + total);
  } else if (Months >= 12) {
    Discount = total * Discount12;
    total = total - Discount;
    console.log("your discount: " + Discount);
    console.log("Total after Discount: " + total);
  }

  const ptChecked = document.getElementById("ptCheck").checked;
  if (ptChecked && PersonalTraningStatue == false) {
    PersonalTraningStatue = true;
    total += PersonalTraning;
    console.log("Total after adding Personal Training: " + total);
  } else if (!ptChecked && PersonalTraningStatue) {
    PersonalTraningStatue = false;
    total -= PersonalTraning;
    console.log("Total after removing Personal Training: " + total);
  }
  let vatAmount = Vat * total;
  total = total + vatAmount;
  console.log("VAT: "+vatAmount.toFixed(2));
  
  console.log("Fainal total: " + total);
}
