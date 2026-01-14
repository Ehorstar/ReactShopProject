import { useGetProductsQuery } from "../store/products.api";
import styles from "../CSS/ProductsList.module.css";

import { Button, Card } from "antd";
import { useAppDispatch } from "../hooks/redux.hook";
import { addToCart } from "../store/cartSlice";

const { Meta } = Card;

const ProductList = () => {
  const { data: products = [], isLoading, error } = useGetProductsQuery();
  const dispatch = useAppDispatch();

  if (isLoading)
    return (
      <div className={styles.container}>
        <p className={styles.loading}>Завантаження...</p>
      </div>
    );

  if (error)
    return (
      <div className={styles.container}>
        <p className={styles.error}>Помилка завантаження</p>
      </div>
    );

  return (
    <div className={styles.container}>
      <div className={styles.productsGrid}>
        {products.map((product) => (
          <Card
            hoverable
            key={product.id}
            className={styles.productCard}
            cover={
              <img
                draggable={false}
                alt={product.title}
                src={product.thumbnail}
              />
            }
          >
            <Meta
              title={product.title}
              description={product.description.substring(0, 100) + "..."}
            />
            <Button onClick={() => dispatch(addToCart(product))}>
              Добавить в корзину
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
