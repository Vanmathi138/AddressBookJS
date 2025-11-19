class Contact {
    constructor(firstName, lastName, address, city, state, zip, phoneNumber, email) {
        if (!namePattern.test(firstName)) 
            throw new Error("Invalid First Name! Should start with Capital & min 3 chars.");

        if (!namePattern.test(lastName)) 
            throw new Error("Invalid Last Name! Should start with Capital & min 3 chars.");

        if (!addressPattern.test(address)) 
            throw new Error("Invalid Address! Minimum 4 characters required.");

        if (!cityStatePattern.test(city)) 
            throw new Error("Invalid City! Minimum 4 alphabetic characters required.");

        if (!cityStatePattern.test(state)) 
            throw new Error("Invalid State! Minimum 4 alphabetic characters required.");

        if (!zipPattern.test(zip)) 
            throw new Error("Invalid ZIP! Should be 6 digits.");

        if (!phonePattern.test(phoneNumber)) 
            throw new Error("Invalid Phone Number! Must be valid 10-digit mobile.");

        if (!emailPattern.test(email)) 
            throw new Error("Invalid Email ID!");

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

const namePattern = /^[A-Z][a-zA-Z]{2,}$/;           
const addressPattern = /^[A-Za-z0-9\s]{4,}$/;         
const cityStatePattern = /^[A-Za-z\s]{4,}$/;          
const zipPattern = /^[1-9][0-9]{5}$/;                
const phonePattern = /^[6-9][0-9]{9}$/;              
const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;

const addressBook = new AddressBook();

try {
    let contact = new Contact(
        "John",
        "Smith",
        "MG Road",
        "Chennai",
        "TamilNadu",
        "600001",
        "9876543210",
        "john.smith@email.com"
    );

    console.log("Contact Created Successfully!");
    console.log(contact.toString());
} catch (error) {
    console.log(error.message);
}
