import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import RouteGuard from "./shared/RouteGuard";

import Home from "./pages/Home";
import Transactions from "./pages/Transactions";

function App() {
  return (
    <Router>
      <Routes>

        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />

        <Route element={<RouteGuard />}>
          <Route path="/" element={<Home />}>
          </Route>
            <Route path="/transactions" element={<Transactions />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
