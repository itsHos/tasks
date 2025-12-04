let q1 = Number(prompt("enter  Your grade"));
switch (true) {
  case q1 < 50 && q1 > 0:
    document.writeln("yala ya fashel yaebn elkalb");
    break;
  case q1 >= 50 && q1 < 65:
    document.writeln("Makbol");
    break;
  case q1 >= 65 && q1 < 75:
    document.writeln("Gide ");
    break;
  case q1 >= 75 && q1 < 85:
    document.writeln("Gide Gda");
    break;
  case q1 >= 85 && q1 <= 100:
    document.writeln("momtaz");
    break;
  case q1 < 0:
    document.writeln("batal 3bt yala");
    break;
  default:
    document.writeln("batal 3bt yala");
}
