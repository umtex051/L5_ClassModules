import ElectronicMedicalCard from "./ElectronicMedicalCard.js";

const cards = [
    new ElectronicMedicalCard("Анна", 25, true, true),
    new ElectronicMedicalCard("Иван", 40, false, false)
];

cards.forEach(card => {
    card.show();
    console.log("-------------------");
});
