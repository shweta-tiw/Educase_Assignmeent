import { useEffect, useState } from "react";
import { Camera } from "lucide-react";

export default function ProfilePage() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("popxUser");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen text-gray-600">
        No user data found. Please sign up first.
      </div>
    );
  }

  return (
    <div className="flex justify-center bg-white min-h-screen overflow-hidden">
      <div className="w-full max-w-sm flex flex-col">
        <h2 className="text-lg font-medium text-gray-900 py-4 px-2">
          Account Settings
        </h2>

        <div className="flex-1 bg-[#F7F8F9] shadow-md px-2 py-10 flex flex-col">
          <div className="flex items-center gap-4 mb-4 relative">
            <div className="relative">
              <img
                src="https://i.pravatar.cc/80?u=popx"
                alt="Profile"
                className="w-16 h-16 rounded-full object-cover "
              />

              <div className="absolute bottom-0 right-0 bg-[#6C25FF] p-1 rounded-full">
                <Camera size={14} className="text-white" />
              </div>
            </div>
            <div>
              <p className="text-base font-semibold text-gray-800">
                {user.fullName}
              </p>
              <p className="text-sm text-gray-500 uppercase">{user.email}</p>
            </div>
          </div>

          <p className="text-gray-600 text-sm leading-relaxed border-b border-dashed border-gray-400 pb-4">
            Lorem ipsum dolor sit amet, consectetur sadipscing elitr, sed diam
            nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam
            erat, sed diam.
          </p>
        </div>
      </div>
    </div>
  );
}
