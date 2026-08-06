import { useContext } from "react";

import { UserContext } from "../../context/UserContext.jsx";

function Heading() {
  const { user } = useContext(UserContext);
  return (
    <div className="mb-6">
      <h1 className="flex items-center gap-2 text-2xl font-semibold text-slate-900">
        Hello, {user?.username} <span className="inline-block">👋</span>
      </h1>
      <p className="mt-1 text-sm text-slate-500">
        What do you want to learn today?
      </p>
    </div>

  )
};

export default Heading;