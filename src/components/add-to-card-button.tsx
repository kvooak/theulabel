"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button.tsx";
import { CartNotification } from "@/components/cart-notification.tsx";
import { type CartItem, useCart } from "@/lib/card-context.tsx";

interface AddToCartButtonProps {
  productId: string;
  productHandle: string;
  productName: string;
  productImage: string;
  productPrice: number;
  productAvailability: boolean;
  selectedSize: string;
  selectedColor: string;
  className?: string;
}

export function AddToCartButton({
                                  productId,
                                  productHandle,
                                  productName,
                                  productImage,
                                  productPrice,
                                  productAvailability,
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
      handle: productHandle,
      name: productName,
      price: productPrice,
      image: productImage,
      availability: productAvailability ? "Available" : "Out of stock.",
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
        Add to Bag
      </Button>

      <CartNotification item={notificationItem} isVisible={showNotification}
                        onClose={() => setShowNotification(false)} />
    </>
  );
}
