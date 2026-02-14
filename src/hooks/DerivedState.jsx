import React, { useState } from "react";

export const DerivedState = () => {
  const [users, setUsers] = useState([
    { name: "Alice", age: 25 },
    { name: "Bob", age: 30 },
    { name: "Charlie", age: 35 },
    { name: "Angles", age: 45 },
  ]);

  // Total user count
  const countUser = users.length;

  // Average age
  const avgAge = users.reduce((acc, cur) => acc + cur.age, 0) / countUser;

  return (
    <div className="m-32 text-5xl">
      <h1>Users List</h1>
      <ul>
        {users.map((curr, index) => (
          <li key={index}>
            {curr.name} - {curr.age} year old.
          </li>
        ))}
      </ul>
      <p>Total user: {countUser}</p>
      <p>Average age: {avgAge}</p>
    </div>
  );
};
