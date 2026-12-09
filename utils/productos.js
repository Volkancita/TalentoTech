export function getPrecioFinal(precio, descuentoPorcentaje = 0) {
  const precioBase = Number(precio);
  const descuento = Number(descuentoPorcentaje);

  if (
    !Number.isFinite(descuento) ||
    descuento <= 0 ||
    descuento > 100
  ) {
    return precioBase;
  }

  return (
    Math.round(
      (precioBase * (1 - descuento / 100) + Number.EPSILON) * 100,
    ) / 100
  );
}
