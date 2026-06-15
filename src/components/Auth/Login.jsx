import React, { useState } from "react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = (evt) => {
    evt.preventDefault();
    console.log("asdhsadf");
    setEmail("");
    setPassword("");
  };

  return (
    <div className="bg-slate-950 text-white flex h-screen w-screen justify-center items-center">
      <div className="border-4 rounded-2xl border-emerald-800 p-20 ">
        <form
          onSubmit={(evt) => {
            submitHandler(evt);
          }}
          className="flex flex-col items-center justify-center"
        >
          <input
            value={email}
            required
            onChange={(evt) => {
              setEmail(evt.target.value);
            }}
            className="outline-none bg-transparent border-2 rounded-full border-emerald-600 text-lg py-2 px-6 font-medium placeholder:text-gray-400"
            type="email"
            placeholder="Enter Mail..."
          />
          <input
            required
            value={password}
            onChange={(evt) => {
              setPassword(evt.target.value);
            }}
            className="outline-none bg-transparent border-2 rounded-full border-emerald-600 text-lg py-2 font-medium px-6 mt-10 placeholder:text-gray-400"
            type="password"
            placeholder="Enter Password..."
          />
          <button className="mt-10 outline-none text-white border-none rounded-full bg-emerald-800 text-xl py-2 px-8 placeholder:text-white font-semibold w-full hover:bg-emerald-700">
            Log In
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
