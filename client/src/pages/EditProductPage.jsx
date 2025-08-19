import EditProductForm from "../components/EditProductForm";
import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

function EditProductPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const response = await axios.get(`http://localhost:4001/products/${id}`);
        setProduct(response.data.data);
      } catch (err) {
        console.error("Error fetching product:", err);
        setError("Failed to load product. Please try again.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleBack = () => {
    navigate("/");
  };

  if (isLoading) {
    return (
      <div>
        <h1>Edit Product Page</h1>
        <div>Loading...</div>
        <button onClick={handleBack}>Back to Home</button>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <h1>Edit Product Page</h1>
        <div style={{ color: "red" }}>{error}</div>
        <button onClick={handleBack}>Back to Home</button>
      </div>
    );
  }

  return (
    <div>
      <h1>Edit Product Page</h1>
      <EditProductForm product={product} />
      <button onClick={handleBack}>Back to Home</button>
    </div>
  );
}

export default EditProductPage;
