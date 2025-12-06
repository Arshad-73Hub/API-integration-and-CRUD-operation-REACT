import { useEffect, useState } from "react";
import "./linksfilestyle.css";
import { useNavigate } from "react-router-dom";
function Integreateapi() {
  let [userdata, setData] = useState([]);
  let [loader, setLoader] = useState(false);
  let [search, setSearch] = useState([]);
  let [filteruser, setfilteruser] = useState([]);
  let navigate = useNavigate();
  useEffect(() => {
    callcustomapi();
  }, []);
  async function callcustomapi() {
    let url = "http://localhost:3000/users";
    let response = await fetch(url);
    let data = await response.json();
    setData(data);
    setfilteruser(data);
    setLoader(true);
  }
  function updateuserdatainapi(id) {
    navigate("/edit/" + id);
  }
  async function deletedatafromapi(id) {
    let url = "http://localhost:3000/users";
    let response = await fetch(url + "/" + id, { method: "delete" });
    let data = await response.json();
    if (data) {
      alert("User deleted successfully");
    }
    callcustomapi();
  }
  function filteruserdata(event) {
    search = event.target.value;
    setSearch(search);
    console.log(search);
    let users = userdata.filter((data) => {
      return data.name.startsWith(search);
    });
    setfilteruser(users);
    console.log(users);
  }
  return (
    <div className="bigwrapper">
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
        API integration using custom API
      </h1>
      <input
        className="searchinputfield"
        type="text"
        placeholder="Enter Name to Search User..."
        onChange={(event) => {
          filteruserdata(event);
        }}
      />
      <ul className="userdetailslist2">
        <li>Name</li>
        <li>Age</li>
        <li>Email</li>
        <li>Action</li>
      </ul>
      {loader ? (
        filteruser.map((data) => (
          <ul className="userdetailslist">
            <li>{data.name}</li>
            <li>{data.age}</li>
            <li>{data.email}</li>
            <li>
              <button
                className="delbtn"
                onClick={() => {
                  deletedatafromapi(data.id);
                }}
              >
                Delete
              </button>
            </li>
            <li>
              <button
                className="editbtn"
                onClick={() => {
                  updateuserdatainapi(data.id);
                }}
              >
                Edit
              </button>
            </li>
          </ul>
        ))
      ) : (
        <h2 style={{ textAlign: "center" }}>Loading Data...</h2>
      )}
    </div>
  );
}
export default Integreateapi;
