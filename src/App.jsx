import { Navigate, Route, Routes } from "react-router-dom";

import Home from "./pages/Home";
import CreateProfile from "./pages/CreateProfie";
import Profiles from "./pages/Profiles";
import Dashboard from "./pages/Dashboard";

import { useKnowledge } from "./context/KnowledgeContext";
import Unlock from "./pages/Unlock";
import CreateQuestion from "./pages/CreateQuestion";
import ReadQuestion from "./pages/ReadQuestion";
import PdfPreview from "./pages/PdfPreview";
import EditQuestion from "./pages/EditQuestion";

function ProtectedRoute({ children }) {
  const { currentUser } = useKnowledge();

  if (!currentUser) {
    return <Navigate to="/profiles" replace />;
  }

  return children;
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/create-profile" element={<CreateProfile />} />

      <Route path="/profiles" element={<Profiles />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />
      <Route
  path="/unlock/:userId"
  element={<Unlock />}
/>

<Route
  path="/create-question"
  element={
    <ProtectedRoute>
      <CreateQuestion />
    </ProtectedRoute>
  }
/>
<Route
  path="/read-question/:questionId"
  element={
    <ProtectedRoute>
      <ReadQuestion />
    </ProtectedRoute>
  }
/>

    <Route
        path="/pdf-preview/:questionId"
        element={
          <ProtectedRoute>
            <PdfPreview />
          </ProtectedRoute>
        }
      />
      <Route
  path="/edit-question/:questionId"
  element={
    <ProtectedRoute>
      <EditQuestion />
    </ProtectedRoute>
  }
/>
      

    </Routes>
  );
}

export default App;