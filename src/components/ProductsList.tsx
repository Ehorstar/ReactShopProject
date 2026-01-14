import { useGetProductsQuery } from "../store/products.api";
import styles from "../CSS/ProductsList.module.css";

import { Button, Card, Flex, Typography } from "antd";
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
              description={
                <Flex
                  vertical
                  gap={6}
                  justify="space-between"
                  style={{ minHeight: "120px" }}
                >
                  <Typography.Paragraph
                    style={{
                      marginBottom: "16px",
                      flex: 1,
                    }}
                    ellipsis={{ rows: 3 }}
                  >
                    {product.description}
                  </Typography.Paragraph>
                  <Typography.Text
                    style={{ fontWeight: "bold", color: "#5fa35f" }}
                  >
                    {product.price}$
                  </Typography.Text>

                  <Button
                    onClick={() => dispatch(addToCart(product))}
                    type="primary"
                    style={{ width: "100%", marginTop: "10px" }}
                  >
                    Добавить в корзину
                  </Button>
                </Flex>
              }
            />
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
