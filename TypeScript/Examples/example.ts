// Interface and type definitions
interface User {
    id: number;
    username: string;
    email: string;
    isAdmin?: boolean;
}
const adminUser: User = {
    id: 1,
    username: "admin",
    email: "admin@example.com",
    isAdmin: true
};