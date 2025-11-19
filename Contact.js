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

    // uc 10
     countByState(state) {
        return this.contactList
            .filter(c => c.state.toLowerCase() === state.toLowerCase())
            .reduce(count => count + 1, 0);
    }

    countByCity(city) {
        return this.contactList
            .filter(c => c.city.toLowerCase() === city.toLowerCase())
            .reduce(count => count + 1, 0);
    }
    viewByState(state) {
        const personsInState = this.contactList
            .filter(c => c.state.toLowerCase() === state.toLowerCase());

        if (personsInState.length === 0) {
            console.log(`No contacts found in state: ${state}`);
            return;
        }

        console.log(`\nContacts in state: ${state}`);
        personsInState.forEach(c => console.log(c.toString()));
    }

    // uc 11
    sortByName() {
        const sortedList = [...this.contactList].sort((a, b) => {
            const nameA = (a.firstName + " " + a.lastName).toLowerCase();
            const nameB = (b.firstName + " " + b.lastName).toLowerCase();
            return nameA.localeCompare(nameB); 
        });

        console.log("\n--- Address Book Sorted by Name ---");
        sortedList.forEach(c => console.log(c.toString()));
    }

    // uc 12
    sortByCity() {
        const sorted = [...this.contactList].sort((a, b) =>
            a.city.toLowerCase().localeCompare(b.city.toLowerCase())
        );
        console.log("\n--- Address Book Sorted by City ---");
        sorted.forEach(c => console.log(c.toString()));
    }
    sortByState() {
        const sorted = [...this.contactList].sort((a, b) =>
            a.state.toLowerCase().localeCompare(b.state.toLowerCase())
        );
        console.log("\n--- Address Book Sorted by State ---");
        sorted.forEach(c => console.log(c.toString()));
    }
    sortByZip() {
        const sorted = [...this.contactList].sort((a, b) => a.zip - b.zip);
        console.log("\n--- Address Book Sorted by ZIP ---");
        sorted.forEach(c => console.log(c.toString()));
    }

    
    viewContacts() {
        console.log("\n--- Address Book Contacts ---");
        this.contactList.forEach((c, index) => {
            console.log(`Contact ${index + 1}: ${c.toString()}`);
        });
    }
}

let myAddressBook = new AddressBook();

try {
    myAddressBook.addContact(new Contact("John", "Doe", "MG Road", "Chennai", "Tamil Nadu", 600001, "9876543210", "john@mail.com"));
    myAddressBook.addContact(new Contact("Sara", "Khan", "Brigade Road", "Bengaluru", "Karnataka", 560001, "9876501234", "sara@mail.com"));
    myAddressBook.addContact(new Contact("Mike", "Tyson", "Anna Nagar", "Chennai", "Tamil Nadu", 600040, "9876543211", "mike@mail.com"));
    myAddressBook.addContact(new Contact("Priya", "Sharma", "Bandra West", "Mumbai", "Maharashtra", 400050, "9876544321", "priya@mail.com"));
} catch (error) {
    console.log(error.message);
}

myAddressBook.sortByCity();
myAddressBook.sortByState();
myAddressBook.sortByZip();


