import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import CreateProductPage from "./pages/CreateProductPage";
import EditProductForm from "./components/EditProductForm";
import HomePage from "./pages/HomePage";
import ViewProductPage from "./pages/ViewProductPage";
import NoMatch from "./pages/NoMatch";


function App() {
  return <div className="App">
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/product/view/:productId" element={<ViewProductPage />} />
        <Route path="/product/create" element={<CreateProductPage />} />
        <Route path="/product/edit/:productId" element={<EditProductForm />} />
        <Route path="*" element={<NoMatch />} />
      </Routes>
    </BrowserRouter>
    </div>;
}

export default App;
