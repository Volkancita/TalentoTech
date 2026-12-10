import './App.css';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout/Layout';
import { ItemListContainer } from './components/ItemListContainer/ItemListContainer';
import { Directorio } from './components/Directorio/Directorio';
import Cart from './components/Cart/Cart';
import { FormularioContainer } from './components/FormularioContainer/FormularioContainer';
import Carousel from './components/Carousel/Carousel';
import { ProductosNacionalesDetalle } from './components/ProductosNacionales/ProductosNacionalesDetalle';
import { Gestion } from './components/Gestion/Gestion';
import Login from './components/Login/Login';
import Registro from './components/Registro/Registro';
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute';
import Perfil from './components/Perfil/Perfil';
import GestionCupones from './components/GestionCupones';
import Checkout from './components/Checkout/Checkout';

function App() {
  return (
    <Routes>
      {/* Contenedor principal con el Layout (Header y Footer fijos) */}
      <Route element={<Layout />}>
        
        {/* 1. Ruta de Inicio */}
        <Route path="/" element={
          <div>
            <h2 style={{ textAlign: 'center', marginBottom: '10px' }}>¡Bienvenidos a nuestra Tienda!</h2>
            <p style={{ textAlign: 'center', marginBottom: '20px', color: '#5f523b' }}>
              Descubre nuestros productos en oferta.
            </p>
            <Carousel />
            <ItemListContainer Mensaje="Productos en Oferta" soloOfertas />
          </div>
        } />

        {/* 2. Catálogo completo de productos */}
        <Route
          path="/productos"
          element={<ItemListContainer Mensaje="Todos los productos" />}
        />
        <Route path="/productos/:id" element={<ProductosNacionalesDetalle />} />
        <Route
          path="/gestion"
          element={
            <ProtectedRoute rolesPermitidos={['admin']}>
              <Gestion />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/cupones"
          element={
            <ProtectedRoute rolesPermitidos={['admin']}>
              <GestionCupones />
            </ProtectedRoute>
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route
          path="/perfil"
          element={
            <ProtectedRoute>
              <Perfil />
            </ProtectedRoute>
          }
        />

        {/* 3. Ruta Nosotros (Equipo leído desde Firestore) */}
        <Route path="/nosotros" element={<Directorio />} />
        <Route path="/destacados" element={<Navigate to="/nosotros" replace />} />

        {/* 4. Ruta de Alta de Producto (Formulario con subida a Imgbb) */}
        <Route
          path="/alta"
          element={
            <ProtectedRoute rolesPermitidos={['admin']}>
              <FormularioContainer />
            </ProtectedRoute>
          }
        />

        {/* 5. Ruta Dinámica para el Detalle de cada Producto */}
       {/* / <Route path="/producto/:id" element={<ProductoDetalle />} /> */}

        {/* 6. Carrito */}
        <Route path="/carrito" element={<Cart />} />
        <Route path="/pago" element={<Checkout />} />

      </Route>
    </Routes>
  );
}

export default App;