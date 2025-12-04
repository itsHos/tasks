let milk = 5;
let syrup = 7;
let ExtraShot = 10;
let Student_descount = 14 / 100;
let Vat = 14 / 100;

// Small seciuon
let small = 45;
let smallMilkBottom = false;
let smallsyrupBottom = false;
let smallExtraShotBottom = false;
let smallStudentDiscount = false;
let Smalltotal = false;

function SmallAddMilk() {
  if (smallMilkBottom == false) {
    smallMilkBottom = true;
    console.log("extra Milk " + milk);
  }
}
function SmallAddsyrup() {
  if (smallsyrupBottom == false) {
    smallsyrupBottom = true;
    console.log("add Syrup: " + syrup);
  }
}
function SmallAddExtraShot() {
  if (smallExtraShotBottom == false) {
    smallExtraShotBottom = true;
    console.log("extra shot:  " + ExtraShot);
  }
}
function StudentDiscount() {
  if (smallStudentDiscount == false) {
    smallStudentDiscount = true;
    console.log("student discount:  " + Student_descount);
  }
}
function TotalSmall() {
  let total = 45;
  if (smallMilkBottom) {
    total += milk;
  }
  if (smallsyrupBottom) {
    total += syrup;
  }
  if (smallExtraShotBottom) {
    total += ExtraShot;
  }
  if (smallStudentDiscount) {
    total *= 1 - Student_descount;
  }
  total = total + total * Vat;
  console.log("Total Small = " + total.toFixed(2));
}

// medime secion
let medium = 55;
let mediumMilkBottom = false;
let mediumsyrupBottom = false;
let mediumExtraShotBottom = false;
let mediumStudentDiscount = false;
let mediumTotal = false;
let baseMedium = 55;

function MediumAddMilk() {
  if (mediumMilkBottom == false) {
    mediumMilkBottom = true;
    console.log("extra Milk " + milk);
  }
}
function MediumAddSyrup() {
  if (mediumsyrupBottom == false) {
    mediumsyrupBottom = true;
    console.log("add Syrup: " + syrup);
  }
}
function MediumAddExtraShot() {
  if (mediumExtraShotBottom == false) {
    mediumExtraShotBottom = true;
    console.log("extra shot:  " + ExtraShot);
  }
}
function MediumStudentDiscount() {
  if (mediumStudentDiscount == false) {
    mediumStudentDiscount = true;
    console.log("student discount:  14%");
  }
}
function TotalMedium() {
  let total = baseMedium;

  if (mediumMilkBottom) {
    total += milk;
  }
  if (mediumsyrupBottom) {
    total += syrup;
  }
  if (mediumExtraShotBottom) {
    total += ExtraShot;
  }
  if (mediumStudentDiscount) {
    total *= 1 - Student_descount;
  }

  console.log("Subtotal before VAT: " + total.toFixed(2));
  total += total * Vat;
  console.log("VAT 14% applied: " + (total * Vat).toFixed(2));
  console.log("Total Medium Price = " + total.toFixed(2));
}
// large secoin
let large = 65;
let largeMilkBottom = false;
let largeSyrupBottom = false;
let largeExtraShotBottom = false;
let largeStudentDiscount = false;
let largeBottom = false;
let baseLarge = 65;

function LargeAddMilk() {
  if (!largeMilkBottom) {
    largeMilkBottom = true;
    console.log("Extra Milk " + milk);
  }
}

function LargeAddSyrup() {
  if (!largeSyrupBottom) {
    largeSyrupBottom = true;
    console.log("Add Syrup: " + syrup);
  }
}

function LargeAddExtraShot() {
  if (!largeExtraShotBottom) {
    largeExtraShotBottom = true;
    console.log("Extra Shot: " + ExtraShot);
  }
}

function LargeStudentDiscount() {
  if (!largeStudentDiscount) {
    largeStudentDiscount = true;
    console.log("Student Discount: 14%");
  }
}

function TotalLarge() {
  let total = baseLarge;

  if (largeMilkBottom) total += milk;
  if (largeSyrupBottom) total += syrup;
  if (largeExtraShotBottom) total += ExtraShot;
  if (largeStudentDiscount) total *= 1 - Student_descount;

  console.log("Subtotal before VAT: " + total.toFixed(2));
  total += total * Vat;
  console.log("VAT 14% applied: " + (total * Vat).toFixed(2));
  console.log("Total Large Price = " + total.toFixed(2));
}
