import type {Option} from "~/product/types";

import type {CartItem} from "../types";
import type {ComponentProps} from "react";

import {useState, useMemo} from "react";
import {Minus, Plus, X} from "lucide-react";

import {parseCurrency} from "~/currency/utils";

import {cn} from "@/lib/utils";
import {Button} from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetClose,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {Label} from "@/components/ui/label";
import {RadioGroup, RadioGroupItem} from "@/components/ui/radio-group";

import {getCartItemPrice} from "../utils";

function CartItemDrawer({
  item,
  onClose,
  onSubmit,
  ...props
}: ComponentProps<typeof Sheet> & {
  item: CartItem;
  onClose: VoidFunction;
  onSubmit: (item: CartItem) => void;
}) {
  const [formData, setFormData] = useState<CartItem>(() => ({...item, options: {}}));
  const total = useMemo(() => parseCurrency(getCartItemPrice(formData)), [formData]);
  const options = useMemo(
    () =>
      item.options
        ? Object.entries(item.options).map(([title, _options]) => ({title, options: _options}))
        : [],
    [item],
  );

  function handleSelectOption(option: Option) {
    setFormData((_formData) => ({
      ..._formData,
      options: {..._formData.options, [option.category]: [option]},
    }));
  }

  function handleQuantityChange(newQuantity: number) {
    const validQuantity = Math.max(1, newQuantity);
    setFormData((_formData) => ({
      ..._formData,
      quantity: validQuantity,
    }));
  }

  return (
    <Sheet
      onOpenChange={(isOpen) => {
        if (!isOpen) {
          setFormData({...item, options: {}});
          onClose();
        }
      }}
      {...props}
    >
      <SheetContent
        className="flex h-full w-full flex-col gap-0 p-0 sm:max-w-md"
        showCloseButton={false}
      >
        <SheetClose
          aria-label="Cerrar"
          className="absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-border/60 bg-background/90 text-foreground shadow-md backdrop-blur transition hover:bg-background"
        >
          <X className="h-4 w-4" />
        </SheetClose>

        <div className="flex-1 overflow-y-auto" data-testid="cart-item-drawer">
          {Boolean(item.image) && (
            <div className="flex h-64 w-full items-center justify-center bg-muted/50 p-4 sm:h-72">
              <img
                alt={item.title}
                className="max-h-full max-w-full rounded-xl object-contain"
                src={item.image}
              />
            </div>
          )}

          <div className="flex flex-col gap-6 p-5">
            <SheetHeader className={cn("space-y-1.5 text-left", {"pt-8": !item.image})}>
              <SheetTitle className="text-2xl font-semibold tracking-tight">
                {item.title}
              </SheetTitle>
              <SheetDescription className="text-sm leading-relaxed whitespace-pre-wrap text-muted-foreground">
                {item.description}
              </SheetDescription>
            </SheetHeader>

            {Boolean(options.length) && (
              <div className="flex flex-col gap-6">
                {options.map((category) => (
                  <div key={category.title} className="flex w-full flex-col gap-3">
                    <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                      {category.title}
                    </p>
                    <RadioGroup
                      aria-label={category.title}
                      value={formData.options?.[category.title]?.[0]?.title ?? null}
                      onValueChange={(value) => {
                        const option = category.options.find((option) => option.title === value);

                        if (option) handleSelectOption(option);
                      }}
                    >
                      <div className="flex flex-col gap-2">
                        {category.options.map((option) => {
                          const isSelected =
                            formData.options?.[category.title]?.[0]?.title === option.title;

                          return (
                            <Label
                              key={option.title}
                              className={cn(
                                "flex w-full cursor-pointer items-center gap-x-3 rounded-xl border px-3.5 py-3 transition",
                                isSelected
                                  ? "border-[#87C87A] bg-[#87C87A]/10 text-foreground"
                                  : "border-border hover:border-[#87C87A]/50 hover:bg-muted/50",
                              )}
                              htmlFor={option.title}
                            >
                              <RadioGroupItem
                                aria-label={option.title}
                                id={option.title}
                                value={option.title}
                              />
                              <div className="flex w-full items-center justify-between gap-2 text-sm">
                                <p className={cn(isSelected && "font-medium")}>{option.title}</p>
                                {Boolean(option.price) && (
                                  <div className="flex items-center gap-1 tabular-nums">
                                    <p className="text-muted-foreground">
                                      {option.price < 0 ? "-" : "+"}
                                    </p>
                                    <p className="font-medium">
                                      {parseCurrency(Math.abs(option.price))}
                                    </p>
                                  </div>
                                )}
                              </div>
                            </Label>
                          );
                        })}
                      </div>
                    </RadioGroup>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <SheetFooter className="border-t bg-background/95 p-4 backdrop-blur sm:flex-col">
          <div className="flex w-full flex-col gap-3">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">Total</p>
              <p className="text-lg font-bold tabular-nums">{total}</p>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-11 items-center rounded-xl border border-input bg-muted/40">
                <button
                  aria-label="Restar cantidad"
                  className="flex h-full w-10 items-center justify-center rounded-l-xl text-muted-foreground transition hover:bg-muted hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40"
                  disabled={formData.quantity <= 1}
                  type="button"
                  onClick={() => handleQuantityChange(formData.quantity - 1)}
                >
                  <Minus className="h-4 w-4" />
                </button>

                <input
                  aria-label="Cantidad"
                  className="h-full w-11 [appearance:textfield] border-x border-input bg-transparent text-center text-sm font-semibold tabular-nums focus:outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                  min={1}
                  type="number"
                  value={formData.quantity}
                  onChange={(e) => {
                    const val = parseInt(e.target.value, 10);
                    handleQuantityChange(Number.isNaN(val) ? 1 : val);
                  }}
                />

                <button
                  aria-label="Sumar cantidad"
                  className="flex h-full w-10 items-center justify-center rounded-r-xl text-muted-foreground transition hover:bg-muted hover:text-foreground"
                  type="button"
                  onClick={() => handleQuantityChange(formData.quantity + 1)}
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <Button
                className="h-11 flex-1 rounded-xl font-semibold"
                size="lg"
                variant="brand"
                onClick={() => {
                  onSubmit(formData);
                  setFormData({...item, options: {}});
                }}
              >
                Agregar al pedido
              </Button>
            </div>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

export default CartItemDrawer;