import {BrowserRouter, Routes, Route} from "react-router-dom";
import LoginPage from "./pages/Login";
import SignUpPage from "./pages/SignUp";
import TeamsPage from "./pages/Teams";
import TeamListPage from "./pages/TeamList";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SignUpPage />} />
        <Route path="/auth/login" element={<LoginPage />} />
        <Route path="/auth/signup" element={<SignUpPage />} />
        <Route path="/teams" element={<TeamsPage />} />
        <Route path="/teamlist" element={<TeamListPage />} />
      </Routes>
    </BrowserRouter>
  )
}
export default App