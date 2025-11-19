"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button.tsx";
import { CartNotification } from "@/components/cart-notification.tsx";
import { type CartItem, useCart } from "@/lib/card-context.tsx";

interface AddToCartButtonProps {
  productId: string;
  productName: string;
  productImage: string;
  productPrice: number;
  selectedSize: string;
  selectedColor: string;
  className?: string;
}

export function AddToCartButton({
                                  productId,
                                  productName,
                                  productImage,
                                  productPrice,
                                  selectedSize,
                                  selectedColor,
                                  className,
                                }: AddToCartButtonProps) {
  const { addItem } = useCart();
  const [notificationItem, setNotificationItem] = useState<CartItem | null>(null);
  const [showNotification, setShowNotification] = useState(false);

  const handleAddToCart = () => {
    const cartItem: CartItem = {
      id: productId,
      name: productName,
      price: productPrice,
      image: productImage,
      size: selectedSize,
      color: selectedColor,
      quantity: 1,
    };

    addItem(cartItem);
    setNotificationItem(cartItem);
    setShowNotification(true);
  };

  return (
    <>
      <Button onClick={handleAddToCart} className={className}>
        Add to Cart
      </Button>

      <CartNotification item={notificationItem} isVisible={showNotification}
                        onClose={() => setShowNotification(false)} />
    </>
  );
}
