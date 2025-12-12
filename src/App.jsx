import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AppLayout from "./components/Layout/AppLayout";
import Activities from "./routes/Activities";
import ActivityDetails from "./routes/ActivityDetails";
import Profile from "./routes/Profile";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Navigate to="/activities" replace />} />
          <Route path="activities" element={<Activities />} />
          <Route path="activities/:id" element={<ActivityDetails />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
