export interface ITestInterface {
    id: number;
    name: string;
}

const user: ITestInterface = {
    id: 1,
    name: "Ajay"
};

console.log(`User ID: ${user.id}, User Name: ${user.name}`);

type Address = {
    street: string;
    city: string;
    zipCode: string;
};

type User = {
    id: number;
    name: string;
    address?:Address;
    pin?: number;
}

const recordDemo: Record<string, User> = {
    "user1": {
        id: 1,
        name: "Ajay",
        address: {
            street: "123 Main St",
            city: "Metropolis",
            zipCode: "12345"
        },
        pin: 56789
    }
}

recordDemo["user2"] = {
    id: 2,
    name: "Vijay"
};

console.log(recordDemo);