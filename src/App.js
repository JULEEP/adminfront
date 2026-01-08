import { Navigate, Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import AdminDashboard from './pages/AdminDashboard';
import ClientDashboard from './pages/ClientDashboard';
import Login from './pages/Login';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          {/* Admin Routes - TEMPORARILY OPEN */}
          <Route path="/admin" element={<AdminDashboard />} />

          {/* Client Routes - TEMPORARILY OPEN */}
          <Route path="/dashboard" element={<ClientDashboard />} />

          {/* Root Redirect - Simplified for now */}
          <Route path="/" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
