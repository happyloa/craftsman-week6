"use client";
import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import { type ProductId } from "./catalog";
import { readCart, updateQuantity, type Cart } from "./cart-model";
import { CartPanel, Quantity } from "./cart-panel";
import { Modal } from "./modal";
export type Shipping = {
  email: string;
  name: string;
  phone: string;
  country: string;
  city: string;
  address: string;
};
const sampleCart: Cart = { "tatami-cup": 1, "baifan-bowl": 2 };

const cartKey = "craftsman-cart-v1";
const ShopContext = createContext<{
  items: Cart;
  sampleItems: Cart;
  setSampleQuantity: (id: ProductId, quantity: number) => void;
  setQuantity: (id: ProductId, quantity: number) => void;
  addItem: (id: ProductId, quantity: number) => void;
  clearCart: (demo: boolean) => void;
  openCart: () => void;
  shipping: Shipping | null;
  setShipping: (shipping: Shipping | null) => void;
} | null>(null);

export function ShopProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Cart>({});
  const [sampleItems, setSampleItems] = useState<Cart>(sampleCart);
  const [ready, setReady] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [shipping, setShipping] = useState<Shipping | null>(null);

  useEffect(() => {
    try {
      setItems(readCart(localStorage.getItem(cartKey)));
    } catch {
      /* Storage is optional. */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) {
      try {
        localStorage.setItem(cartKey, JSON.stringify(items));
      } catch {
        /* Storage is optional. */
      }
    }
  }, [items, ready]);

  function setQuantity(id: ProductId, quantity: number) {
    setItems((current) => updateQuantity(current, id, quantity));
  }
  function addItem(id: ProductId, quantity: number) {
    setItems((current) =>
      updateQuantity(current, id, (current[id] ?? 0) + quantity),
    );
    setCartOpen(true);
  }

  return (
    <ShopContext.Provider
      value={{
        items,
        sampleItems,
        setSampleQuantity: (id, quantity) =>
          setSampleItems((current) => updateQuantity(current, id, quantity)),
        setQuantity,
        addItem,
        clearCart: (demo) => (demo ? setSampleItems(sampleCart) : setItems({})),
        openCart: () => setCartOpen(true),
        shipping,
        setShipping,
      }}
    >
      {children}
      <Modal
        className="drawer fixed inset-y-0 right-0 left-auto m-0 h-full max-h-none w-full max-w-none border-0 bg-white p-0 text-ink [--slide-offset:100%] backdrop:bg-ink/30 md:w-[540px]"
        label="Cart List"
        open={cartOpen}
        onClose={() => setCartOpen(false)}
      >
        <CartPanel
          items={items}
          setQuantity={setQuantity}
          onClose={() => setCartOpen(false)}
        />
      </Modal>
    </ShopContext.Provider>
  );
}

export function useShop() {
  const context = useContext(ShopContext);
  if (!context) throw new Error("Missing shop provider");
  return context;
}

export function PurchaseControls({ id }: { id: ProductId }) {
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useShop();
  return (
    <>
      <div className="max-md:col-start-1 max-md:row-start-3">
        <Quantity
          className="h-14 rounded-control bg-surface px-4"
          value={quantity}
          onChange={setQuantity}
        />
      </div>
      <button
        type="button"
        className="button max-md:col-span-full max-md:mt-4"
        onClick={() => addItem(id, quantity)}
      >
        Add to cart
      </button>
    </>
  );
}

export function CartPreview({ demo }: { demo: boolean }) {
  const shop = useShop();
  return (
    <main data-cart-preview className="fixed inset-0 z-2">
      <h1 className="sr-only">Cart List</h1>
      <div className="fixed inset-0 z-2 bg-ink/30" />
      <CartPanel
        items={demo ? shop.sampleItems : shop.items}
        setQuantity={demo ? shop.setSampleQuantity : shop.setQuantity}
        demo={demo}
      />
    </main>
  );
}
