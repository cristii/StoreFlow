"use client";

import Image from "next/image";
import { MoreVertical } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { Product } from "@/lib/storeflow-data";
import { cn } from "@/lib/utils";
import { StatusBadge } from "./status-badge";

type ProductTableProps = {
  products: Product[];
  selectedProductId: string;
  onSelectProduct: (productId: string) => void;
};

export function ProductTable({
  products,
  selectedProductId,
  onSelectProduct,
}: ProductTableProps) {
  return (
    <Card className="overflow-hidden">
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-[620px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs font-bold uppercase text-slate-500">
              <th className="px-4 py-3">Product</th>
              <th className="px-4 py-3">Description</th>
              <th className="px-4 py-3">SEO</th>
              <th className="px-4 py-3">Shopify</th>
              <th className="w-10 px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {products.map((product) => {
              const selected = product.id === selectedProductId;

              return (
                <tr
                  className={cn(
                    "border-b border-slate-100 transition last:border-0 hover:bg-slate-50 focus:outline-none focus-visible:bg-indigo-50",
                    selected && "bg-indigo-50/70 ring-1 ring-inset ring-[#5b4ef7]",
                  )}
                  key={product.id}
                  onClick={() => onSelectProduct(product.id)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      onSelectProduct(product.id);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Image
                        alt=""
                        className="rounded-md border border-slate-200 object-cover"
                        height={44}
                        src={product.image}
                        width={54}
                      />
                      <span className="font-bold text-slate-950">{product.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={product.descriptionStatus} />
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={product.seoStatus} />
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={product.shopifyStatus} />
                  </td>
                  <td className="px-4 py-3 text-slate-500">
                    <MoreVertical className="size-5" />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="space-y-3 p-3 md:hidden">
        {products.map((product) => {
          const selected = product.id === selectedProductId;

          return (
            <button
              className={cn(
                "w-full rounded-lg border border-slate-200 bg-white p-3 text-left shadow-sm",
                selected && "border-[#5b4ef7] bg-indigo-50",
              )}
              key={product.id}
              onClick={() => onSelectProduct(product.id)}
            >
              <div className="flex items-center gap-3">
                <Image
                  alt=""
                  className="rounded-md border border-slate-200 object-cover"
                  height={54}
                  src={product.image}
                  width={66}
                />
                <div className="min-w-0">
                  <p className="truncate font-bold text-slate-950">{product.name}</p>
                  <p className="mt-1 text-xs text-slate-500">{product.material}</p>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <StatusBadge status={product.descriptionStatus} />
                <StatusBadge status={product.seoStatus} />
                <StatusBadge status={product.shopifyStatus} />
              </div>
            </button>
          );
        })}
      </div>
    </Card>
  );
}
