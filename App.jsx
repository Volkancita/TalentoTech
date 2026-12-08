import './App.css';
import { Layout } from './components/Layout/Layout';
import Carousel from './components/Carousel/Carousel';
import { ItemListContainer } from './components/ItemListContainer/ItemListContainer';
import { Directorio } from './components/Directorio/Directorio';
import { FormularioContainer } from './components/FormularioContainer/FormularioContainer';

function App() {
  return (
    <Layout>
      {/* Banner principal (Carrusel) */}
      <div style={{ padding: '24px 20px 8px' }}>
        <Carousel intervalo={5000} />
      </div>

      <h2 style={{ textAlign: 'center', marginTop: '24px', marginBottom: '8px' }}>
        ¡Bienvenidos a nuestra Tienda!
      </h2>
      <p style={{ textAlign: 'center', marginBottom: '20px', color: 'var(--text-p, #6e5662)' }}>
        Productos cargados dinámicamente mediante useEffect y fetch.
      </p>
      
      {/* 1. Catálogo de productos (Clase 4 y 5) */}
      <ItemListContainer Mensaje="Nuestros productos destacados" />

      {/* 2. Formulario para agregar productos con subida de imagen (Clase 06) */}
      <FormularioContainer />

      {/* 3. Directorio de contactos - Sobre Nosotros */}
      <Directorio />
    </Layout>
  );
}

export default App;
