export default class MedicalCard {
    #deleted = false;

    constructor(patientName, age, isInsured) {
        this._patientName = patientName;
        this._age = age;
        this._isInsured = isInsured;
    }

    get patientName() {
        return this._patientName;
    }

    set patientName(value) {
        this._patientName = value;
    }

    get age() {
        return this._age;
    }

    set age(value) {
        this._age = value;
    }

    get isInsured() {
        return this._isInsured;
    }

    set isInsured(value) {
        this._isInsured = value;
    }

    show() {
        if (this.#deleted) {
            console.log("Медицинская карта удалена");
            return;
        }

        console.log("Имя пациента:", this._patientName);
        console.log("Возраст:", this._age);
        console.log("Есть страховка:", this.#getInsuranceInfo());
    }

    delete() {
        this.#deleted = true;
        this._patientName = null;
        this._age = null;
        this._isInsured = null;
    }

    copy() {
        return this;
    }

    #getInsuranceInfo() {
        return this._isInsured ? "Да" : "Нет";
    }

    static clone(card) {
        return new this(card.patientName, card.age, card.isInsured);
    }
}
