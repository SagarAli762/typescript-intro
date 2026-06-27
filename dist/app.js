"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const student1 = {
    name: "Sagar",
    age: 25,
    isEnrolled: true,
    courses: ["Javascript", "TypeScript", "React"],
    scores: [88, 92, 90],
    info: ["Sagar", 25, true],
};
const student2 = {
    name: "Emran",
    age: 29,
    isEnrolled: true,
    courses: ["Javascript", "TypeScript", "React"],
    scores: [88, 92, 90],
    info: ["Sagar", 25, true],
};
function studentDetails(student1) {
    console.log(student1.name);
    console.log(student1.age);
    console.log(student1.isEnrolled);
    console.log(student1.courses.join(", "));
    console.log(student1.scores);
    console.log(student1.info.join(", "));
}
studentDetails(student1);
function displayStudent(student2) {
    console.log(student2.name);
    console.log(student2.age);
}
displayStudent(student2);
//# sourceMappingURL=app.js.map