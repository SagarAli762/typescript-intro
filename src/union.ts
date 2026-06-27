type User = {
  id: string;
  name: string;
};
type Admin = {
  isAdmin: boolean;
};
type AdminUser = User & Admin;

const admin: AdminUser = {
  id: "user1",
  name: "Sagar Ali",
  isAdmin: true,
};
console.log(admin);
