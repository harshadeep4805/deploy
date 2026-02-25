import { BrowserRouter, Routes } from "react-router-dom";
//import { Routes} from "react-router-dom";
import { Route } from "react-router-dom";
import Register from "./Register"; 


function app() {
  return(
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/reg" element={<Register />} />
      <Route path="/h" element={<h1>Home </h1>} />
    </Routes>
    </BrowserRouter></>
  )
}
export default app