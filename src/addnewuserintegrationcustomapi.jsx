import { useState } from "react";
import "./linksfilestyle.css";
import { useNavigate } from "react-router";

function Adduser() {
  let [name, setName] = useState("");
  let [age, setAge] = useState("");
  let [email, setEmail] = useState("");
  let navigate = useNavigate();
  async function addusertoapi() {
    let url = "http://localhost:3000/users";
    let response = await fetch(url, {
      method: "Post",
      body: JSON.stringify({ name, age, email }),
    });
    let data = await response.json();
    if (data) {
      alert("New User added successfully");
    }
    navigate("/");
  }
  return (
    <div className="wrapper">
      <div className="addusers">
        <h1 className="heading">Add New User</h1>
        <input
          defaultValue={name}
          type="text"
          placeholder="Enter Name"
          onChange={(event) => {
            setName(event.target.value);
          }}
        />
        <input
          defaultValue={age}
          type="text"
          placeholder="Enter Age"
          onChange={(event) => {
            setAge(event.target.value);
          }}
        />

        <input
          defaultValue={email}
          type="text"
          placeholder="Enter Email"
          onChange={(event) => {
            setEmail(event.target.value);
          }}
        />

        <button onClick={addusertoapi} className="btn-add">
          Add User
        </button>
      </div>
    </div>
  );
}
export default Adduser;
