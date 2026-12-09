import React, { useState } from 'react';
import { FormularioProducto } from '../FormularioProducto/FormularioProducto';

export function FormularioContainer() {
  const [datosForm, setDatosForm] = useState({
    nombre: '',
    precio: '',
    stock: ''
  });

  const [imagenFile, setImagenFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const manejarCambio = (evento) => {
    const { name, value } = evento.target;
    setDatosForm({
      ...datosForm,
      [name]: value
    });
  };

  const manejarCambioImagen = (evento) => {
    setImagenFile(evento.target.files[0]);
  };

  const manejarEnvio = async (evento) => {
    evento.preventDefault();

    if (!imagenFile) {
      alert("Por favor, selecciona una imagen para el producto.");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append('image', imagenFile);

    try {
      console.log("Subiendo imagen a Imgbb...");
      
      const respuestaImgbb = await fetch(`https://api.imgbb.com/1/upload?key=b5fd4f600186bdd8c96030b7452d1dd8`, {
        method: 'POST',
        body: formData,
      });

      const datosImgbb = await respuestaImgbb.json();
      console.log("Respuesta de Imgbb:", datosImgbb);

      if (datosImgbb.success) {
        console.log("Imagen subida con éxito. URL:", datosImgbb.data.url);

        const productoCompleto = {
          ...datosForm,
          urlImagen: datosImgbb.data.url
        };

        console.log('Enviando los siguientes datos COMPLETOS a la API:', productoCompleto);
        alert('¡Producto guardado con éxito! Revisa la consola.');
        
        setDatosForm({ nombre: '', precio: '', stock: '' });
        setImagenFile(null);
      } else {
        throw new Error(datosImgbb.error?.message || 'La subida de la imagen a Imgbb falló.');
      }
    } catch (error) {
      console.error("Error en el proceso de envío:", error);
      alert(`Hubo un error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <FormularioProducto
      datosForm={datosForm}
      manejarCambio={manejarCambio}
      manejarEnvio={manejarEnvio}
      manejarCambioImagen={manejarCambioImagen}
      loading={loading}
    />
  );
}

export default FormularioContainer;