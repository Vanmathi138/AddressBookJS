class Contact {
    constructor(firstName, lastName, address, city, state, zip, phoneNumber, email) {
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
        return `
        ${this.firstName} ${this.lastName}
        Address: ${this.address}, ${this.city}, ${this.state} - ${this.zip}
        Phone: ${this.phoneNumber}
        Email: ${this.email}`;
    }
}
class AddressBook {
    constructor() {
        this.contacts = [];
    }

    addContact(contact) {
        
        let exists = this.contacts.some(c =>
            c.firstName === contact.firstName &&
            c.lastName === contact.lastName
        );

        if (exists) {
            console.log("Contact already exists!");
            return;
        }

        this.contacts.push(contact);
        console.log("Contact added successfully!");
    }

    viewAllContacts() {
        if (this.contacts.length === 0) {
            console.log("No contacts available.");
            return;
        }

        this.contacts.forEach((c, index) => {
            console.log(`\nContact ${index + 1}:`);
            console.log(c.toString());
        });
    }

    editContact(firstName, lastName, newData) {
        let contact = this.contacts.find(c =>
            c.firstName === firstName && c.lastName === lastName
        );

        if (!contact) {
            console.log("Contact not found!");
            return;
        }

        Object.assign(contact, newData);
        console.log("Contact updated successfully!");
    }

    deleteContact(firstName, lastName) {
        let initialLength = this.contacts.length;

        this.contacts = this.contacts.filter(c =>
            !(c.firstName === firstName && c.lastName === lastName)
        );

        if (this.contacts.length < initialLength) {
            console.log("Contact deleted successfully!");
        } else {
            console.log("Contact not found!");
        }
    }

    countContacts() {
        return this.contacts.length;
    }
}
// Creating Address Book
const addressBook = new AddressBook();

// Creating contacts
const contact1 = new Contact(
    "Vanmathi",
    "S",
    "123, Anna Nagar",
    "Chennai",
    "Tamil Nadu",
    "600040",
    "9876543210",
    "vanmathi@test.com"
);

const contact2 = new Contact(
    "John",
    "Doe",
    "45, MG Road",
    "Bengaluru",
    "Karnataka",
    "560001",
    "9876501234",
    "john.doe@example.com"
);

// Adding contacts
addressBook.addContact(contact1);
addressBook.addContact(contact2);

// Viewing contacts
addressBook.viewAllContacts();

// Editing a contact
addressBook.editContact("Vanmathi", "S", { city: "Coimbatore", zip: "641001" });

// Deleting a contact
addressBook.deleteContact("John", "Doe");

// Count contacts
console.log("Total Contacts =", addressBook.countContacts());
