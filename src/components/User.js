import { useState } from "react";

const User = (props) => {

    const [count] = useState(0);
    const [count1] = useState(1);
  return (
    <div className="user-card">
      <h3>Name : {props.name} function</h3>
      <p>Email: {props.email}</p>
      <p>Age: {props.age}</p>
        <p>Count: {count}</p>
        <p>Count1: {count1}</p>
    </div>
  );
};

export default User;