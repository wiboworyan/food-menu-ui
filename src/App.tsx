import { Routes, Route, Navigate } from 'react-router-dom';

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';
import CategoryList from './pages/CategoryList';
import CategoryCreate from './pages/CategoryCreate';
import CategoryEdit from './pages/CategoryEdit';
import MenuList from './pages/MenuList';
import MenuCreate from './pages/MenuCreate';
import MenuEdit from './pages/MenuEdit';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={ <ProtectedRoute> <Dashboard /> </ProtectedRoute> } />
      <Route path="/categories" element={ <ProtectedRoute> <CategoryList /> </ProtectedRoute> } />
      <Route path="/categories/new" element={ <ProtectedRoute> <CategoryCreate /> </ProtectedRoute> } />
      <Route path="/categories/:id" element={ <ProtectedRoute> <CategoryEdit /> </ProtectedRoute> } />
      <Route path="/menus" element={ <ProtectedRoute> <MenuList /> </ProtectedRoute> } />
      <Route path="/menus/new" element={ <ProtectedRoute> <MenuCreate /> </ProtectedRoute> } />
      <Route path="/menus/:id" element={ <ProtectedRoute> <MenuEdit /> </ProtectedRoute> } />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}