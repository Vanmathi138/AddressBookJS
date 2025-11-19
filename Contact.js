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

    //Uc4 - Edit Contact
    editContact(firstName, lastName, newData) {

        let contact = this.contactList.find(c =>
            c.firstName === firstName && c.lastName === lastName
        );

        if (!contact) {
            throw new Error("Contact not found!");
        }

        const namePattern = /^[A-Z][a-zA-Z]{2,}$/;
        const addressPattern = /^[A-Za-z0-9\s]{4,}$/;
        const cityStatePattern = /^[A-Za-z\s]{4,}$/;
        const zipPattern = /^[1-9][0-9]{5}$/;
        const phonePattern = /^[6-9][0-9]{9}$/;
        const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;

        if (newData.firstName && !namePattern.test(newData.firstName))
            throw new Error("Invalid First Name!");

        if (newData.lastName && !namePattern.test(newData.lastName))
            throw new Error("Invalid Last Name!");

        if (newData.address && !addressPattern.test(newData.address))
            throw new Error("Invalid Address!");

        if (newData.city && !cityStatePattern.test(newData.city))
            throw new Error("Invalid City!");

        if (newData.state && !cityStatePattern.test(newData.state))
            throw new Error("Invalid State!");

        if (newData.zip && !zipPattern.test(newData.zip))
            throw new Error("Invalid Zip Code!");

        if (newData.phoneNumber && !phonePattern.test(newData.phoneNumber))
            throw new Error("Invalid Phone Number!");

        if (newData.email && !emailPattern.test(newData.email))
            throw new Error("Invalid Email!");

        Object.assign(contact, newData);

        console.log("Contact updated successfully!");
    }

    //Uc 5 - Delete
    deleteContact(firstName, lastName) {
        const initialLength = this.contactList.length;

        this.contactList = this.contactList.filter(c =>
            !(c.firstName === firstName && c.lastName === lastName)
        );

        if (this.contactList.length === initialLength) {
            throw new Error("Contact not found! Cannot delete.");
        }

        console.log("Contact deleted successfully!");
    }

    //uc 6
    countContacts() {
        return this.contactList.reduce((count) => count + 1, 0);
    }

    // uc 7
    addContact(contact) {
    const duplicateCount = this.contactList
        .filter(c => c.firstName === contact.firstName)        
        .filter(c => c.lastName === contact.lastName)           
        .reduce(count => count + 1, 0);                         

    if (duplicateCount > 0) {
        throw new Error("Duplicate Entry! This person already exists.");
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

    let duplicateContact = new Contact(
        "John",
        "Smith",     
        "Anna Nagar",
        "Chennai",
        "TamilNadu",
        "600040",
        "9876504321",
        "john.duplicate@mail.com"
    );

    addressBook.addContact(contact1);
    addressBook.addContact(duplicateContact);  

} catch (error) {
    console.log("Error:", error.message);
}
