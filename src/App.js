/*
  Descripción: Archivo fuente del proyecto App.
  Funciones:
    - Componente React AppContent.
  Requiere:
    - Módulos locales del proyecto
    - React
    - React Router
*/

// App.js es el punto de entrada de la aplicación.
// Aquí se cargan los estilos globales, el router y el contexto de autenticación.
import * as React from "react";
import { useDispatch } from "react-redux";
import "./styles/styles.css";
import "./styles/mediaqueries.css";
import "./styles/animaciones.css";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/layout/Navbar/Navbar";
import Layout from "./components/layout/Layout";
import Footer from "./components/layout/Footer/Footer";
import CartSidebar from "./components/cart/CartSidebar/CartSidebar";
// Route targets moved to src/routes/Routes.jsx
import WhatsAppFloat from "./components/layout/WhatsAppFloat/WhatsAppFloat";
import GlobalStyles from "./styles/GlobalStyles";
import AppRoutes from "./routes/Routes";
import { setCategories } from "./redux/categories/categoriesSlice";
import { setProducts } from "./redux/products/productsSlice";
import { setRecommendedSource } from "./redux/recommended/recommendedSlices";
import { setCartItems } from "./redux/cart/cartSlice";
import { getRemoteCart } from "./services/cartService";
import { useAuth } from "./context/AuthContext";
import { getCatalog } from "./services/catalogService";

function AppContent() {
  const dispatch = useDispatch();
  const { user } = useAuth();

  React.useEffect(() => {
    let isMounted = true;

    getCatalog()
      .then(({ products, categories }) => {
        if (!isMounted) return;
        dispatch(setProducts(products));
        dispatch(setRecommendedSource(products));
        dispatch(setCategories(categories));
      })
      .catch((error) => {
        console.warn("Se mantiene el catálogo local:", error.message);
      });

    return () => {
      isMounted = false;
    };
  }, [dispatch]);

  React.useEffect(() => {
    const token = localStorage.getItem("wtech-token");
    if (!user?.id || !token) return undefined;

    getRemoteCart(token)
      .then((cart) => {
        if (!cart?.items) return;
        dispatch(
          setCartItems(
            cart.items.map(({ product, quantity }) => ({
              ...product,
              id: product.id ?? product._id,
              category:
                typeof product.category === "string"
                  ? product.category
                  : product.category?.slug,
              quantity,
            })),
          ),
        );
      })
      .catch((error) =>
        console.warn("Se mantiene el carrito local:", error.message),
      );

    return undefined;
  }, [dispatch, user?.id]);

  return React.createElement(
    React.Fragment,
    null,
    React.createElement(Navbar, null),
    React.createElement(CartSidebar, null),
    React.createElement(Layout, null, React.createElement(AppRoutes, null)),
    React.createElement(Footer, null),
    React.createElement(WhatsAppFloat, null),
  );
}

function App() {
  return React.createElement(
    AuthProvider,
    null,
    React.createElement(
      BrowserRouter,
      null,
      React.createElement(GlobalStyles, null),
      React.createElement(AppContent, null),
    ),
  );
}

export default App;
