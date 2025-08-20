import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const storedUser = JSON.parse(localStorage.getItem("popxUser"));

    if (!storedUser) {
      alert("No user found. Please register first.");
      return;
    }

    if (email === storedUser.email && password === storedUser.password) {
      alert("Login successful!");
      navigate("/profile");
    } else {
      alert("Invalid email or password.");
    }
  };

  return (
    <div className="flex justify-center min-h-screen bg-white">
      <form
        onSubmit={handleLogin}
        className="max-w-sm w-full bg-[#F7F8F9] p-8 rounded-md shadow-md flex flex-col"
      >
        <h2 className="text-2xl font-bold mb-2 text-gray-900">
          Sign in to your <br /> PopX account
        </h2>
        <p className="text-gray-500 text-sm mb-8">
          Lorem ipsum dolor sit amet, <br />
          consectetur adipiscing elit.
        </p>

        <div className="mb-6 relative">
          <label
            htmlFor="email"
            className="absolute -top-2 left-3 bg-white px-1 text-xs font-medium text-[#6C25FF]"
          >
            Email
          </label>
          <input
            id="email"
            type="email"
            placeholder="Enter email address"
            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-600 placeholder:text-sm"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="mb-6 relative">
          <label
            htmlFor="password"
            className="absolute -top-2 left-3 bg-white px-1 text-xs font-medium text-[#6C25FF]"
          >
            Password
          </label>
          <input
            id="password"
            type="password"
            placeholder="Enter password"
            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-600 placeholder:text-sm"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

       
        <button
          type="submit"
          className="w-full bg-[#CBCBCB]  text-white font-semibold py-3 rounded-md transition"
        >
          Login
        </button>
      </form>
    </div>
  );
}
