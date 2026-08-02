import "./App.css";
import { Routes, Route, Navigate } from "react-router-dom";
import { Chat, Dashboard, History, Home, Login, MyPdf, NotFound, Profile, Settings, Signup, Starred, UserLayout,
} from "./pages/Index.tsx";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Navigate to="/docmind-ai/home" />} />

        <Route path="/docmind-ai">
          <Route path="home" element={<Home />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Signup />} />
        </Route>

        <Route path="/docmind-ai" element={<UserLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="documents" element={<MyPdf />} />
          <Route path="chats" element={<Chat />} />
          <Route path="history" element={<History />} />
          <Route path="starred" element={<Starred />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
