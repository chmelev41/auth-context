import React from 'react';
import { useParams, Link } from 'react-router-dom';

interface ProductParams {
  id: string;
}

const ProductDetail: React.FC = () => {
  const { id } = useParams<ProductParams>();

  return (
    <div>
      <h1>Детали продукта</h1>
      <p>Вы открыли продукт с ID: <strong>{id}</strong></p>
      <Link to="/products">← Назад к списку</Link>
    </div>
  );
};

export default ProductDetail;