class Contact {
    constructor(firstName, lastName, address, city, state, zip, phoneNumber, email) {

        const namePattern = /^[A-Z][a-zA-Z]{2,}$/;
        const addressPattern = /^[A-Za-z0-9\s]{4,}$/;
        const cityStatePattern = /^[A-Za-z\s]{4,}$/;
        const zipPattern = /^[1-9][0-9]{5}$/;
        const phonePattern = /^[6-9][0-9]{9}$/;
        const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;

        if (!namePattern.test(firstName)) throw new Error("Invalid First Name");
        if (!namePattern.test(lastName)) throw new Error("Invalid Last Name");
        if (!addressPattern.test(address)) throw new Error("Invalid Address");
        if (!cityStatePattern.test(city)) throw new Error("Invalid City");
        if (!cityStatePattern.test(state)) throw new Error("Invalid State");
        if (!zipPattern.test(zip)) throw new Error("Invalid ZIP Code");
        if (!phonePattern.test(phoneNumber)) throw new Error("Invalid Phone Number");
        if (!emailPattern.test(email)) throw new Error("Invalid Email");

        this.firstName = firstName;
        this.lastName = lastName;
        this.address = address;
        this.city = city;
        this.state = state;
        this.zip = zip;
        this.phoneNumber = phoneNumber;
        this.email = email;
    }

    toString() {
        return `${this.firstName} 
        ${this.lastName}, ${this.address}, 
        ${this.city}, ${this.state}, ${this.zip}, 
        ${this.phoneNumber}, ${this.email}`;
    }
}
class AddressBook {
    constructor() {
        this.contactList = [];   
    }

    addContact(contact) {
        const duplicate = this.contactList.some(c =>
            c.firstName === contact.firstName &&
            c.lastName === contact.lastName
        );

        if (duplicate) {
            throw new Error("Contact already exists in Address Book!");
        }

        this.contactList.push(contact);
        console.log("Contact added successfully!");
    }

    viewContacts() {
        console.log("\n--- Address Book Contacts ---");
        this.contactList.forEach((c, index) => {
            console.log(`Contact ${index + 1}: ${c.toString()}`);
        });
    }
}
try {
    const addressBook = new AddressBook();

    let contact1 = new Contact(
        "John",
        "Smith",
        "MG Road",
        "Chennai",
        "TamilNadu",
        "600001",
        "9876543210",
        "john.smith@mail.com"
    );

    let contact2 = new Contact(
        "Van",
        "Mathi",
        "Anna Nagar",
        "Chennai",
        "TamilNadu",
        "600040",
        "9876501234",
        "vanmathi@mail.com"
    );

    addressBook.addContact(contact1);
    addressBook.addContact(contact2);

    addressBook.viewContacts();

} catch (error) {
    console.log("Error:", error.message);
}
