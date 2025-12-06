import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";

function Editdatainapi() {
  let [name, setName] = useState("");
  let [age, setAge] = useState("");
  let [email, setEmail] = useState("");
  let { id } = useParams();
  let navigate = useNavigate();
  async function gettingdatainfields() {
    console.log(id);
    let url = "http://localhost:3000/users/" + id;
    let response = await fetch(url);
    let data = await response.json();
    setName(data.name);
    setAge(data.age);
    setEmail(data.email);
  }
  async function updatedatainapi() {
    let url = "http://localhost:3000/users/" + id;
    let response = await fetch(url, {
      method: "Put",
      body: JSON.stringify({ name, age, email }),
    });
    let data = response.json();
    if (data) {
      alert("Details Updated Successfully");
      navigate("/");
    }
  }
  useEffect(() => {
    gettingdatainfields();
  }, []);
  return (
    <div className="editparent">
      <div className="editwrapper">
        <h1>Edit User Details</h1>
        <input
          type="text"
          value={name}
          onChange={(event) => {
            setName(event.target.value);
          }}
        />

        <input
          type="text"
          value={age}
          onChange={(event) => {
            setAge(event.target.value);
          }}
        />

        <input
          type="text"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
          }}
        />

        <button className="updatebtn" onClick={updatedatainapi}>
          Update Details
        </button>
      </div>
    </div>
  );
}
export default Editdatainapi;
