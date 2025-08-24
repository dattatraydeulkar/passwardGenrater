import { useCallback, useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [length, setlength] = useState(8);
  const [allowNumber, setallowNumber] = useState(false);
  const [allowChar, setallowChar] = useState(true);
  const [password, setpassword] = useState("");
  const passwordgenerter = useCallback(() => {
    let pass = "";
    let string = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (allowNumber) string += "0123456789";
    if (allowChar) string += "!@#$%^&*(){}:";
    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * string.length+1);
      pass += string.charAt(char);
    }
    setpassword(pass);
  }, [length, allowNumber, allowChar, setpassword]);

 useEffect(()=>{
  passwordgenerter()
 },[allowChar,allowNumber,length,passwordgenerter])
  return (
    <>
      <h1 className="text-4xl text-white">Password Generator</h1>
      <div className=" bg-gray-700 w-full max-w-lg mx-auto p-7  rounded-lg m-6 text-orange-500">
        <div className=" flex shadow  rounded-lg  overflow-hidden mg4  bg-white px-5 py-3">
          <input
            type="text"
            placeholder="passwor"
            value={password}
            className="outline-none px-1 py-3 w-full"
          />
          <button className="outline-none bg-blue-700 px-3 py-0.5 shrink-0 text-white rounded-md">
            copy
          </button>
        </div>
        <div className=" flex text-sm  gap-x-2 my-3">
          <div className="flex items-center gap-x-3">
            <input
              type="range"
              min={6}
              max={100}
              value={length}
              className="cursor-pointer"
              onChange={(e) => {
                setlength(e.target.value);
              }}
            />
            <label>length:{length}</label>
          </div>
          <div className="flex items-center gap-x-3">
            <input
              type="checkBox"
              className="cursor-pointer"
              defaultChecked={allowNumber}
              id="number"
              onChange={() => {
                setallowNumber((prv) => !prv);
              }}
            />
            <label htmlFor="number">Number</label>
          </div>
          <div className="flex items-center gap-x-3">
            <input
              type="checkBox"
              defaultChecked={allowChar}
              className="cursor-pointer"
              id="char"
              onChange={() => {
                setallowChar((prv) => !prv)
              }}
            />
            <label htmlFor="char">Character</label>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
