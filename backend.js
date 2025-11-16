const Dates = [
  "Ideal Date Idea: Keshi Concert",
  "Ideal Date Idea: Valorant",
  "Ideal Date Idea: Seaside Bakery",
  "Ideal Date Idea: Get Matcha",
  "Ideal Date Idea: Beach",
  "Ideal Date Idea: ASTI Coral Club Bake Sale",
  "Ideal Date Idea: Laufey Concert",
  "Ideal Date Idea: Clash Royale",
  
];
function generate() {
  const randomDate = Math.floor(Math.random() * Dates.length);

  const rDate = Dates[randomDate];

  document.getElementById("six_seven").innerHTML = rDate;
}
