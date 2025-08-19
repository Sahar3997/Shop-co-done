import { products ,productsTop} from "./data.jsx";
import ProductItem from "./ProductItem.jsx";

function ProductPage() {
  return (
    <>
    <ProductItem products={products} name=' NEW ARRIVALS' button='View All'/>
    <hr className="text-black/10"/>
       <ProductItem products={productsTop} name='TOP SELLING' button='View All'/>

    </>
 
  );
}
export default ProductPage;
