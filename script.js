var text = prompt("Ismingizni yozin ");
console.log("Assalomu alekum  " + text);

var age = prompt("Yoshingizni Nechida").trim();

if (age > 18 && age < 28) {
  console.log("ha");
} else {
  console.log("Yoq");
}

var gender = prompt("Jinsingizni yozing").toLowerCase();

if (gender == "erkak") {
  console.log("Siz erkaksiz");
} else if (gender == "ayol") {
  console.log("Siz ayolsiz");
} else {
  console.log("Notugri");
}

var ish = prompt("Armiyaga borganmisiz? (ha yoki yoq)").toLowerCase();

if (ish == "ha") {
  console.log("Siz Armiyaga Borgansiz");
} else if (ish == "yoq" && ish == "yoq") {
  console.log("Siz Armiyaga Bormagansiz");
} else {
  console.log("Notogri");
}