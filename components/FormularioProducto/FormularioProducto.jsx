import React from 'react';
import styles from './FormularioProducto.module.css';

export function FormularioProducto({ 
  datosForm, 
  manejarCambio, 
  manejarEnvio, 
  manejarCambioImagen, 
  loading,
  modoEdicion = false,
  manejarCancelarEdicion,
}) {
  return (
    <form className={styles.form} onSubmit={manejarEnvio}>
      <h3>{modoEdicion ? 'Editar Producto' : 'Agregar Nuevo Producto'}</h3>

      <div className={styles.campo}>
        <label>Nombre del Producto:</label>
        <input
          type="text"
          placeholder="Ej: Lampara Rilakkuma"
          name="nombre"
          minLength={3}
          maxLength={80}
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
          min="0.01"
          step="any"
          value={datosForm.precio}
          onChange={manejarCambio}
          required
        />
      </div>

      <div className={styles.campo}>
        <label htmlFor="descuentoPorcentaje">Descuento (%)</label>
        <input
          id="descuentoPorcentaje"
          type="number"
          name="descuentoPorcentaje"
          min="0"
          max="100"
          step="any"
          value={datosForm.descuentoPorcentaje}
          onChange={manejarCambio}
          required
        />
        <small>Usa 0 para no aplicar descuento.</small>
      </div>

      <div className={styles.campo}>
        <label>Stock:</label>
        <input
          type="number"
          placeholder="Ej: 10"
          name="stock"
          min="0"
          step="1"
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
          minLength={3}
          maxLength={40}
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
          required={!modoEdicion}
        />
        {modoEdicion && (
          <small>Si no seleccionas una imagen, se conservará la actual.</small>
        )}
      </div>

      <button 
        type="submit" 
        className={styles.boton} 
        disabled={loading}
      >
        {loading
          ? 'Guardando producto...'
          : modoEdicion
            ? 'Guardar Cambios'
            : 'Guardar Producto'}
      </button>
      {modoEdicion && (
        <button
          type="button"
          className={styles.botonCancelar}
          onClick={manejarCancelarEdicion}
          disabled={loading}
        >
          Cancelar
        </button>
      )}
    </form>
  );
}