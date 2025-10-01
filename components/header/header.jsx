import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import myImage from "../../assets/hello.jpg";
import SubsForm from "../SubsForm/SubsForm";

function Header() {


  return (
    <>

     <h1>Hello!!, React + Vite!</h1>;
      <img src={myImage} alt="My Example" width="200" />
       <SubsForm />
      

    </>
  )
}

export default Header
