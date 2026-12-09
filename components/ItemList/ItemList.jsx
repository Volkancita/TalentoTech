import { Item } from "../Item/Item";

export function ItemList({ productos }) {
  return (
    <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
      {productos.map(prod => (
        <Item
          key={prod.id}
          {...prod}
          detalleLink={`/productos/${prod.id}`}
        />
      ))}
    </div>
  );
}