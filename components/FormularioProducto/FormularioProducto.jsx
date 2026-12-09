import React from 'react';
import styles from './FormularioProducto.module.css';

export function FormularioProducto({ 
  datosForm, 
  manejarCambio, 
  manejarEnvio, 
  manejarCambioImagen, 
  loading 
}) {
  return (
    <form className={styles.form} onSubmit={manejarEnvio}>
      <h3>Agregar Nuevo Producto</h3>

      <div className={styles.campo}>
        <label>Nombre del Producto:</label>
        <input
          type="text"
          placeholder="Ej: Lampara Rilakkuma"
          name="nombre"
          value={datosForm.nombre}
          onChange={manejarCambio}
          required
        />
      </div>

      <div className={styles.campo}>
        <label>Precio: $</label>
        <input
          type="number"
          placeholder="Ej: 95000"
          name="precio"
          value={datosForm.precio}
          onChange={manejarCambio}
          required
        />
      </div>

      <div className={styles.campo}>
        <label>Stock:</label>
        <input
          type="number"
          placeholder="Ej: 10"
          name="stock"
          value={datosForm.stock}
          onChange={manejarCambio}
          required
        />
      </div>

      <div className={styles.campo}>
        <label>Categoría:</label>
        <input
          type="text"
          placeholder="Ej: Decoración"
          name="categoria"
          value={datosForm.categoria}
          onChange={manejarCambio}
          required
        />
      </div>

      <div className={styles.campo}>
        <label>Imagen del Producto:</label>
        <input
          type="file"
          accept="image/*"
          onChange={manejarCambioImagen}
          required
        />
      </div>

      <button 
        type="submit" 
        className={styles.boton} 
        disabled={loading}
      >
        {loading ? 'Subiendo imagen y guardando...' : 'Guardar Producto'}
      </button>
    </form>
  );
}