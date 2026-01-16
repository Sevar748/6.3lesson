


// 1
type User1 = { id: number; role: string };

const users1: User1[] = [
    { id: 1, role: "admin" },
    { id: 2, role: "user" },
];

const res1 = users1.filter(u => u.role === "admin");
console.log(res1);

// 2
type Product2 = {
    id: number;
    price: number;
    discount: number;
    finalPrice?: number;
};

const products2: Product2[] = [
    { id: 1, price: 30000, discount: 5000 },
];

const res2 = products2.map(p => ({
    ...p,
    finalPrice: p.price - p.discount,
}));
console.log(res2);

// 3
type Student3 = {
    name: string;
    grades: number[];
};

const students3: Student3[] = [
    { name: "Ali", grades: [4, 5, 3] },
];

const res3 = students3.map(s => ({
    name: s.name,
    avg: s.grades.reduce((a, b) => a + b, 0) / s.grades.length,
}));
console.log(res3);

// 4
type Item4 = { name: string; price?: number };

const items4: Item4[] = [
    { name: "A", price: 100 },
    { name: "B" },
];

const res4 = items4.filter(i => i.price !== undefined);
console.log(res4);

// 5
type Order5 = { id: number; prices: number[] };

const orders5: Order5[] = [
    { id: 1, prices: [100, 200] },
];

const res5 = orders5.map(o => ({
    id: o.id,
    total: o.prices.reduce((a, b) => a + b, 0),
}));
console.log(res5);

// 6
type User6 = { name: string; city: string };

const users6: User6[] = [
    { name: "Ali", city: "Tashkent" },
    { name: "Vali", city: "Samarkand" },
];

const res6 = users6.filter(u => u.city === "Tashkent");
console.log(res6);

// 7
type User7 = { id: number; isActive: boolean };

const users7: User7[] = [
    { id: 1, isActive: true },
    { id: 2, isActive: false },
];

const res7 = users7.filter(u => u.isActive);
console.log(res7);

// 8
type Product8 = { name: string; category: string };

const products8: Product8[] = [
    { name: "Apple", category: "fruit" },
    { name: "Carrot", category: "vegetable" },
];

const res8 = products8.reduce<Record<string, Product8[]>>((acc, p) => {
    acc[p.category] ??= [];
    acc[p.category].push(p);
    return acc;
}, {});
console.log(res8);

// 9
type Employee9 = {
    firstName: string;
    lastName: string;
    fullName?: string;
};

const employees9: Employee9[] = [
    { firstName: "Ali", lastName: "Valiyev" },
];

const res9 = employees9.map(e => ({
    ...e,
    fullName: `${e.firstName} ${e.lastName}`,
}));
console.log(res9);

// 10
const numbers10: number[] = [1, 2, 2, 3];
const res10 = [...new Set(numbers10)];
console.log(res10);

// 11
type Post11 = { title: string; comments: string[] };

const posts11: Post11[] = [
    { title: "A", comments: [] },
    { title: "B", comments: ["ok"] },
];

const res11 = posts11.filter(p => p.comments.length > 0);
console.log(res11);

// 12
type User12 = { name: string; email?: string };

const users12: User12[] = [
    { name: "Ali" },
    { name: "Vali", email: "a@mail.com" },
];

const res12 = users12.filter(u => !u.email);
console.log(res12);

// 13
type Order13 = { id: number; total: number };

const orders13: Order13[] = [
    { id: 1, total: 200 },
    { id: 2, total: 500 },
];

const res13 = orders13.reduce((max, o) =>
    o.total > max.total ? o : max
);
console.log(res13);

// 14
type Product14 = { name: string; price: number };

const products14: Product14[] = [
    { name: "A", price: 100 },
    { name: "B", price: 50 },
];

const res14 = products14.reduce((min, p) =>
    p.price < min.price ? p : min
);
console.log(res14);

// 15
type User15 = { name: string; age: number };

const users15: User15[] = [
    { name: "A", age: 30 },
    { name: "B", age: 20 },
];

const res15 = [...users15].sort((a, b) => a.age - b.age);
console.log(res15);

// 16
type Task16 = { title: string; completed: boolean };

const tasks16: Task16[] = [
    { title: "A", completed: false },
    { title: "B", completed: true },
];

const res16 = tasks16.filter(t => !t.completed);
console.log(res16);

// 17
type User17 = { role: string };

const users17: User17[] = [
    { role: "admin" },
    { role: "user" },
];

const res17 = users17.map(u => u.role);
console.log(res17);

// 18
type Cart = { quantity: number };

const cart: Cart[] = [
    { quantity: 2 },
    { quantity: 3 },
];

const res18 = cart.reduce((sum, c) => sum + c.quantity, 0);
console.log(res18);

// 19
type User = { name: string; address?: string };

const users: User[] = [
    { name: "Ali", address: "Tashkent" },
    { name: "Vali" },
];

const ress = users.filter(u => u.address);
console.log(ress);

// 20
type Product = { name: string; price: unknown };

const products: Product[] = [
    { name: "A", price: 100 },
    { name: "B", price: "200" },
];

const res = products.filter(p => typeof p.price == "number");
console.log(res);
