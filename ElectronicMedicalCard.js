import MedicalCard from "./MedicalCard.js";

export default class ElectronicMedicalCard extends MedicalCard {
    #deleted = false;

    constructor(patientName, age, isInsured, isElectronic) {
        super(patientName, age, isInsured);
        this._isElectronic = isElectronic;
    }

    get isElectronic() {
        return this._isElectronic;
    }

    set isElectronic(value) {
        this._isElectronic = value;
    }

    show() {
        if (this.#deleted) {
            console.log("Медицинская карта удалена");
            return;
        }

        super.show();
        console.log("Электронная карта:", this._isElectronic ? "Да" : "Нет");
    }

    delete() {
        this.#deleted = true;
        super.delete();
        this._isElectronic = null;
    }

    copy() {
        return this;
    }

    static clone(card) {
        return new ElectronicMedicalCard(
            card.patientName,
            card.age,
            card.isInsured,
            card.isElectronic
        );
    }
}
