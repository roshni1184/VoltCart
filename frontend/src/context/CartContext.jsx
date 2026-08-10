// import { createContext, useContext, useState, useEffect } from "react";
// import toast from "react-hot-toast";

// const CartContext = createContext();

// export const useCart = () => useContext(CartContext);

// const STORAGE_KEY = "VoltCart_cart";

// export const CartProvider = ({ children }) => {
//   const [items, setItems] = useState(() => {
//     try {
//       const saved = localStorage.getItem(STORAGE_KEY);
//       return saved ? JSON.parse(saved) : [];
//     } catch {
//       return [];
//     }
//   });

//   useEffect(() => {
//     localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
//   }, [items]);

//   const addToCart = (product, quantity = 1) => {
//     setItems((prev) => {
//       const existing = prev.find((i) => i.productId === product._id);
//       if (existing) {
//         return prev.map((i) =>
//           i.productId === product._id ? { ...i, quantity: i.quantity + quantity } : i
//         );
//       }
//       return [
//         ...prev,
//         {
//           productId: product._id,
//           name: product.name,
//           slug: product.slug,
//           price: product.discountPrice > 0 ? product.discountPrice : product.price,
//           image: product.images?.[0]?.url || "",
//           minOrderQty: product.minOrderQty || 1,
//           quantity: Math.max(quantity, product.minOrderQty || 1),
//         },
//       ];
//     });
//     toast.success(`${product.name} added to cart`);
//   };

//   const updateQuantity = (productId, quantity) => {
//     setItems((prev) =>
//       prev.map((i) => (i.productId === productId ? { ...i, quantity: Math.max(1, quantity) } : i))
//     );
//   };

//   const removeFromCart = (productId) => {
//     setItems((prev) => prev.filter((i) => i.productId !== productId));
//     toast.success("Item removed from cart");
//   };

//   const clearCart = () => setItems([]);

//   const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
//   const totalPrice = items.reduce((sum, i) => sum + i.quantity * i.price, 0);

//   return (
//     <CartContext.Provider
//       value={{ items, addToCart, updateQuantity, removeFromCart, clearCart, totalItems, totalPrice }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// };


import { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const navigate = useNavigate();

  // Current logged in user ke hisaab se storage key
  const getStorageKey = () => {
    const user = JSON.parse(localStorage.getItem("VoltCart_user"));
    return user
      ? `VoltCart_cart_${user._id}`
      : "VoltCart_guest_cart";
  };

  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(getStorageKey());
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Login / Logout hone par sahi cart load karega
  useEffect(() => {
    try {
      const saved = localStorage.getItem(getStorageKey());
      setItems(saved ? JSON.parse(saved) : []);
    } catch {
      setItems([]);
    }
  }, [localStorage.getItem("VoltCart_user")]);

  // Current user ka cart save karega
  useEffect(() => {
    localStorage.setItem(getStorageKey(), JSON.stringify(items));
  }, [items]);

  const addToCart = (product, quantity = 1) => {
    const token = localStorage.getItem("VoltCart_token");

    if (!token) {
      toast.error("Please login to add items to cart");
      navigate("/login");
      return;
    }

    setItems((prev) => {
      const existing = prev.find(
        (item) => item.productId === product._id
      );

      if (existing) {
        return prev.map((item) =>
          item.productId === product._id
            ? {
                ...item,
                quantity: item.quantity + quantity,
              }
            : item
        );
      }

      return [
        ...prev,
        {
          productId: product._id,
          name: product.name,
          slug: product.slug,
          price:
            product.discountPrice > 0
              ? product.discountPrice
              : product.price,
          image: product.images?.[0]?.url || "",
          minOrderQty: product.minOrderQty || 1,
          quantity: Math.max(
            quantity,
            product.minOrderQty || 1
          ),
        },
      ];
    });

    toast.success(`${product.name} added to cart`);
  };
    const updateQuantity = (productId, quantity) => {
    setItems((prev) =>
      prev.map((item) =>
        item.productId === productId
          ? {
              ...item,
              quantity: Math.max(1, quantity),
            }
          : item
      )
    );
  };

  const removeFromCart = (productId) => {
    setItems((prev) => prev.filter((item) => item.productId !== productId));
    toast.success("Item removed from cart");
  };

  const clearCart = () => {
    setItems([]);
  };

  const totalItems = items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const totalPrice = items.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};