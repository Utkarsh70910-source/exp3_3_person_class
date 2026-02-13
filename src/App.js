import React from "react";

class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  introduce() {
    return `Hello, my name is ${this.name}.`;
  }
}

class Student extends Person {
  constructor(name, age, major) {
    super(name, age);
    this.major = major;
  }

  introduce() {
    return `Hello, my name is ${this.name} and I'm studying ${this.major}.`;
  }
}

class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
  }

  introduce() {
    return `Hello, my name is ${this.name} and I teach ${this.subject}.`;
  }
}

function App() {
  const person = new Person("Alex Johnson", 30);
  const student = new Student("Emma Watson", 20, "Computer Science");
  const teacher = new Teacher("Dr. James Wilson", 45, "Mathematics");

  return (
  <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10">

    <h1 className="text-4xl font-bold mb-10">
      Person Class Hierarchy
    </h1>

    <div className="w-full max-w-2xl space-y-6">

      {/* Person Card */}
      <div className="bg-white p-6 rounded-xl shadow-md border">
        <h2 className="text-2xl font-semibold">
          {person.name} (Person)
        </h2>
        <p className="mt-2">Age: {person.age}</p>
        <p className="italic text-gray-600 mt-2">
          {person.introduce()}
        </p>
      </div>

      {/* Student Card */}
      <div className="bg-white p-6 rounded-xl shadow-md border">
        <h2 className="text-2xl font-semibold">
          {student.name} (Student)
        </h2>
        <p className="mt-2">Age: {student.age}</p>
        <p className="italic text-gray-600 mt-2">
          {student.introduce()}
        </p>
        <p className="mt-2">Major: {student.major}</p>
      </div>

      {/* Teacher Card */}
      <div className="bg-white p-6 rounded-xl shadow-md border">
        <h2 className="text-2xl font-semibold">
          {teacher.name} (Teacher)
        </h2>
        <p className="mt-2">Age: {teacher.age}</p>
        <p className="italic text-gray-600 mt-2">
          {teacher.introduce()}
        </p>
        <p className="mt-2">Teaching: {teacher.subject}</p>
      </div>

    </div>
  </div>
);


}

export default App;
