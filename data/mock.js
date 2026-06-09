export const MOCK_USER = { name: "Mary", lastLogin: "Today" };


export const MOCK_ACCOUNTS = [
{ id: "a1", name: "Everyday Current", number: "•••• 1142", balance: 1260.42 },
{ id: "a2", name: "Savings", number: "•••• 8831", balance: 9540.0 },
];


export const MOCK_TRANSACTIONS = [
{ id: "t1", desc: "Grocery Store", amount: -24.18, date: "2026-01-27" },
{ id: "t2", desc: "Pension Payment", amount: 910.0, date: "2026-01-25" },
{ id: "t3", desc: "Pharmacy", amount: -8.75, date: "2026-01-23" },
];


export const MOCK_PAYEES = [
{ id: "p1", name: "Electric Company" },
{ id: "p2", name: "Water Utility" },
{ id: "p3", name: "Council Tax" },
];


export const formatGBP = (n) =>
new Intl.NumberFormat(undefined, { style: "currency", currency: "GBP" }).format(n);