import ProductInfo from "../../../components/product/ProductInfo"
import styles from "./ProductPage.module.css";

export default async function ProductPage({ params }) {
  const { id } = await params;

  return (
    <div className={styles["productPageApp"]}>
      <ProductInfo id={id} />
    </div>
  );
}
