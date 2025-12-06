import { BrowserRouter, Routes, Route, Link } from "react-router";
import Editdatainapi from "./editdatainapi";
import Adduser from "./addnewuserintegrationcustomapi";
import Integreateapi from "./Integratingcustomapi";

function App() {
  return (
    <>
      <BrowserRouter>
        <div className="stylelinks">
          <Link to="/">Home</Link>
          <Link to="list">Add User</Link>
        </div>
        <Routes>
          <Route path="/" element={<Integreateapi />} />
          <Route path="list" element={<Adduser />} />
          <Route path="/edit/:id" element={<Editdatainapi />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
