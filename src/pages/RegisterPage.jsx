import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function RegisterPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    isAgency: "Yes",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("popxUser", JSON.stringify(formData));
    navigate("/profile");
  };

  const fields = [
    { label: "Full Name", name: "fullName", type: "text" },
    { label: "Phone Number", name: "phone", type: "tel" },
    { label: "Email Address", name: "email", type: "email" },
    { label: "Password", name: "password", type: "password" },
    { label: "Company Name", name: "company", type: "text" },
  ];

  return (
    <div className="flex justify-center min-h-screen bg-white">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm bg-[#F7F8F9] p-8 rounded-md flex flex-col justify-between"
      >
        <div>
          <h2 className="text-2xl font-bold mb-6 text-gray-900">
            Create your <br /> PopX account
          </h2>

        
          {fields.map(({ label, name, type }) => (
            <div key={name} className="mb-6 relative">
              <label
                htmlFor={name}
                className="absolute -top-2 left-3 bg-white px-1 text-xs font-medium text-[#6C25FF] flex items-center"
              >
                {label}
                {name !== "company" && (
                  <span className="text-red-500 ml-1">*</span>
                )}
              </label>
              <input
                id={name}
                type={type}
                name={name}
                placeholder={`Enter ${label}`}
                value={formData[name]}
                onChange={handleChange}
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-600 placeholder:text-sm"
                required={name !== "company"}
              />
            </div>
          ))}

          <div className="mb-6 relative">
            <label className="text-sm font-medium text-gray-700">
              Are you an Agency?
              <span className="text-red-500 ml-1">*</span>
            </label>
            <div className="flex gap-6">
              {["Yes", "No"].map((option) => (
                <label
                  key={option}
                  className="flex items-center text-sm font-medium text-gray-700"
                >
                  <input
                    type="radio"
                    name="isAgency"
                    value={option}
                    checked={formData.isAgency === option}
                    onChange={handleChange}
                    className="mr-2 accent-purple-600"
                  />
                  {option}
                </label>
              ))}
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-[#6C25FF] hover:bg-purple-800 text-white font-semibold py-3 rounded-md transition"
        >
          Create Account
        </button>
      </form>
    </div>
  );
}
