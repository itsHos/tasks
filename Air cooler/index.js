let AiroColerSpead = 16;
let AiroColerStatuse = false;
let increases = 16;
let fanSpaed = 0;
let fanStatuse = false;
function AiroColerPower() {
  if (AiroColerStatuse == false) {
    AiroColerStatuse = true;
    increases = 16;
    console.log("AiroColerStatuse on and it's spead is:" + AiroColerSpead);
    
  } else {
    AiroColerStatuse = false;

    console.log("AiroColerStatuse of");
    
  }
}

function plas() {
  if (AiroColerStatuse == false) {
    console.log("open Airo Coler to run");
  } else if (increases < 40) {
    increases++;
    console.log("your temperature is:" + increases);
    console.clear();
  }
}
function mainus() {
  if (AiroColerStatuse == false) {
    console.log("open Airo Coler to run");
  } else if (increases < 40 && increases > 16) {
    increases--;
    console.log("your temperature is:" + increases);
    console.clear();
  }
}
function fan() {
  if (fanStatuse == false && fanSpaed < 5) {
    fanStatuse = true;
    fanSpaed++;
    console.log("AiroColerStatuse on and it's spead is:" + fanSpaed);
  } else if ((fanStatuse = true && fanSpaed == 5)) {
    console.log("fan of");
    fanStatuse = false;
    fanSpaed=0;
    console.clear();
  }
}
