import React, { useState } from 'react';
import { addDoc, collection, doc, updateDoc } from 'firebase/firestore';
import { FormularioProducto } from '../FormularioProducto/FormularioProducto';
import { db } from '../../firebase/config';

export function FormularioContainer({
  productoEditando = null,
  onEdicionGuardada,
  onProductoCreado,
  onCancelarEdicion,
}) {
  const [datosForm, setDatosForm] = useState(() => ({
    nombre: productoEditando?.nombre ?? '',
    precio: productoEditando?.precio ?? '',
    descuentoPorcentaje: productoEditando?.descuentoPorcentaje ?? 0,
    stock: productoEditando?.stock ?? '',
    categoria: productoEditando?.categoria ?? '',
  }));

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
    const formulario = evento.currentTarget;
    const nombre = datosForm.nombre.trim();
    const categoria = datosForm.categoria.trim();
    const precio = Number(datosForm.precio);
    const stock = Number(datosForm.stock);
    const descuentoPorcentaje = Number(datosForm.descuentoPorcentaje);

    if (
      nombre.length < 3 ||
      nombre.length > 80 ||
      categoria.length < 3 ||
      categoria.length > 40 ||
      datosForm.precio.trim() === '' ||
      datosForm.descuentoPorcentaje === '' ||
      datosForm.stock.trim() === '' ||
      !Number.isFinite(precio) ||
      precio <= 0 ||
      !Number.isFinite(descuentoPorcentaje) ||
      descuentoPorcentaje < 0 ||
      descuentoPorcentaje > 100 ||
      !Number.isInteger(stock) ||
      stock < 0
    ) {
      alert(
        'Complete los campos correctamente: nombre (3-80 caracteres), categoría (3-40 caracteres), precio mayor a cero, descuento entre 0 y 100 y stock entero igual o mayor a cero.',
      );
      return;
    }

    if (!productoEditando && !imagenFile) {
      alert("Por favor, selecciona una imagen para el producto.");
      return;
    }

    setLoading(true);

    try {
      let imagen = productoEditando?.imagen;

      if (imagenFile) {
        const formData = new FormData();
        formData.append('image', imagenFile);

        const respuestaImgbb = await fetch(`https://api.imgbb.com/1/upload?key=b5fd4f600186bdd8c96030b7452d1dd8`, {
          method: 'POST',
          body: formData,
        });

        const datosImgbb = await respuestaImgbb.json();

        if (!respuestaImgbb.ok || !datosImgbb.success) {
          throw new Error(datosImgbb.error?.message || 'La subida de la imagen a Imgbb falló.');
        }

        imagen = datosImgbb.data.url;
      }

      const productoCompleto = {
        ...datosForm,
        nombre,
        categoria,
        precio,
        stock,
        descuentoPorcentaje,
        oferta: descuentoPorcentaje > 0,
        ...(imagen ? { imagen } : {}),
      };

      if (productoEditando) {
        await updateDoc(
          doc(db, 'Productos nacionales', productoEditando.id),
          productoCompleto,
        );
        onEdicionGuardada?.({
          ...productoEditando,
          ...productoCompleto,
        });
        alert('¡Producto actualizado con éxito!');
      } else {
        const productoRef = await addDoc(
          collection(db, 'Productos nacionales'),
          productoCompleto,
        );
        onProductoCreado?.({ ...productoCompleto, id: productoRef.id });
        alert('¡Producto guardado con éxito!');
        formulario.reset();
        setDatosForm({
          nombre: '',
          precio: '',
          descuentoPorcentaje: 0,
          stock: '',
          categoria: '',
        });
      }

      setImagenFile(null);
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
      modoEdicion={Boolean(productoEditando)}
      manejarCancelarEdicion={onCancelarEdicion}
    />
  );
}

export default FormularioContainer;