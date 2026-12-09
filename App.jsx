import './App.css';
import { Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout/Layout';
import { ItemListContainer } from './components/ItemListContainer/ItemListContainer';
import { Directorio } from './components/Directorio/Directorio';
import Cart from './components/Cart/Cart';
import { FormularioContainer } from './components/FormularioContainer/FormularioContainer';
import Carousel from './components/Carousel/Carousel';
import { ProductosNacionales } from './components/ProductosNacionales/ProductosNacionales';
import { ProductosNacionalesDetalle } from './components/ProductosNacionales/ProductosNacionalesDetalle';
import { Gestion } from './components/Gestion/Gestion';
import Login from './components/Login/Login';
import Registro from './components/Registro/Registro';
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute';
import Perfil from './components/Perfil/Perfil';
import GestionCupones from './components/GestionCupones';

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
              Productos cargados dinámicamente mediante useEffect y fetch.
            </p>
            <Carousel />
            <ItemListContainer Mensaje="Nuestros productos destacados" />
          </div>
        } />

        {/* 2. Ruta de Productos */}
        {/* <Route path="/productos" element={<ItemListContainer Mensaje="Catálogo Completo de Productos" />} /> */}

        {/* Productos nacionales cargados desde Firestore */}
        <Route path="/productos" element={<ProductosNacionales />} />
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

        {/* 3. Ruta de Destacados (Directorio / Equipo) */}
        <Route path="/destacados" element={<Directorio />} />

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

      </Route>
    </Routes>
  );
}

export default App;