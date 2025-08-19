import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function ViewProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  console.log(id);

  useEffect(() => {
    axios.get(`http://localhost:4001/products/${id}`).then((res) => {
      setProduct(res.data.data);
    });
  }, [id]);

  const handleBack = () => {
    navigate("/");
  };

  return (
    <div>
      <h1>View Product Page</h1>
      <div className="view-product-container">
        {product && (
          <>
            <h2>Product Title: {product.name}</h2>
            <p>Product Price: {product.price}</p>
            <p>Product Description: {product.description}</p>
          </>
        )}
      </div>
      <button onClick={handleBack}>Back to Home</button>
    </div>
  );
}

export default ViewProductPage;
