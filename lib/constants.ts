export const ADMIN_CREDENTIALS = {
  username: "MS@Patna",
  password: "ManojKumar"
};

export const CLEAR_DB_CODE = "ManojSharmaDanceAcademy";

export const ADMIN_MENU = [
  "Dashboard",
  "Sign Ups",
  "Enrolled Students",
  "Teachers",
  "Approval for Sign up",
  "Approval of Course Purchase",
  "Add Admins",
  "Sending Notices",
  "Settings",
  "Profile",
  "Birthdays",
  "Store",
  "Courses",
  "Reset Password",
  "Call us",
  "Current Enrollments",
  "Expenses"
];

export const COURSES = [
  {
    id: "guitar",
    name: "Guitar Classes",
    fee: 2000,
    classesPerMonth: 20,
    teacher: "Rohit Anand",
    classType: "One to One",
    mode: "Online + Offline"
  },
  {
    id: "dance",
    name: "Dance Classes",
    fee: 2500,
    classesPerMonth: 20,
    teacher: "Priya Kumari",
    classType: "Group",
    mode: "Online + Offline"
  },
  {
    id: "drawing",
    name: "Drawing Classes",
    fee: 1800,
    classesPerMonth: 16,
    teacher: "Naveen Sinha",
    classType: "One to One",
    mode: "Online"
  },
  {
    id: "karate",
    name: "Karate Classes",
    fee: 2200,
    classesPerMonth: 20,
    teacher: "Aman Verma",
    classType: "Group",
    mode: "Online + Offline"
  }
];

export const STORE_PRODUCTS = [
  { id: "1", name: "Acoustic Guitar", mrp: 8500, price: 6999 },
  { id: "2", name: "Ballet Dress", mrp: 2500, price: 1899 },
  { id: "3", name: "Drawing Kit", mrp: 1800, price: 1199 },
  { id: "4", name: "Karate Uniform", mrp: 2000, price: 1499 }
];

export const FREEZE_RULES = [
  "1 month course → 10 days freeze",
  "3 month course → 1 month freeze",
  "6 month course → 1.5 months freeze",
  "12 month course → 3 months freeze"
];
