"use client"

import { IcShoppingCart } from "@/registry/fastwa/icons/ic-shopping-cart"
import { Button } from "@/registry/fastwa/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/registry/fastwa/ui/dialog"
import { useChat } from "./use-chat"

export function CartDialog() {
  const { cartOpen, setCartOpen, active, cart, setCart, send } = useChat()
  return (
    <Dialog open={cartOpen} onOpenChange={setCartOpen}>
      <DialogContent size="md">
        <DialogHeader>
          <DialogTitle>Your cart</DialogTitle>
          <DialogDescription>
            {active.name} · {cart.reduce((n, i) => n + i.qty, 0)} items
          </DialogDescription>
        </DialogHeader>
        <ul className="flex flex-col divide-y">
          {cart.map((i) => (
            <li key={i.id} className="flex items-center gap-3 py-3">
              <span className="flex size-12 items-center justify-center rounded-lg bg-wa-wash">
                <IcShoppingCart className="size-5 text-muted-foreground" />
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="truncate">{i.name}</span>
                <span className="text-sm text-muted-foreground">
                  R$ {(i.price * i.qty).toFixed(2).replace(".", ",")}
                </span>
              </span>
              <span className="flex items-center rounded-full border">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() =>
                    setCart((c) =>
                      c
                        .map((x) =>
                          x.id === i.id ? { ...x, qty: x.qty - 1 } : x
                        )
                        .filter((x) => x.qty > 0)
                    )
                  }
                  className="size-8 cursor-pointer"
                >
                  −
                </button>
                <span className="w-6 text-center text-sm">{i.qty}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() =>
                    setCart((c) =>
                      c.map((x) =>
                        x.id === i.id ? { ...x, qty: x.qty + 1 } : x
                      )
                    )
                  }
                  className="size-8 cursor-pointer"
                >
                  +
                </button>
              </span>
            </li>
          ))}
          {cart.length === 0 && (
            <li className="py-6 text-center text-sm text-muted-foreground">
              Your cart is empty
            </li>
          )}
        </ul>
        <p className="flex justify-between text-base font-medium">
          <span>Estimated total</span>
          <span>
            R${" "}
            {cart
              .reduce((n, i) => n + i.price * i.qty, 0)
              .toFixed(2)
              .replace(".", ",")}
          </span>
        </p>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Continue shopping</Button>
          </DialogClose>
          <Button
            disabled={cart.length === 0}
            onClick={() => {
              send({
                kind: "text",
                text: `🛒 ${cart.map((i) => `${i.qty}× ${i.name}`).join(", ")}`,
              })
              setCartOpen(false)
            }}
          >
            Send to business
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
