"use client";

import { useMemo, useState } from "react";
import { ChatPanel } from "./chat-panel";
import { InspectorPanel } from "./inspector-panel";
import { ProductPreviewCard } from "./product-preview-card";
import { ProductTable } from "./product-table";
import { WorkflowChecklist } from "./workflow-checklist";
import { WorkflowLane } from "./workflow-lane";
import { WorkspaceThreePanel } from "./workspace-three-panel";
import { products } from "@/lib/storeflow-data";

export function ProductsWorkspace() {
  const [selectedProductId, setSelectedProductId] = useState("linen-table-runner");
  const selectedProduct = useMemo(
    () => products.find((product) => product.id === selectedProductId) ?? products[0],
    [selectedProductId],
  );

  return (
    <WorkspaceThreePanel chat={<ChatPanel />} inspector={<InspectorPanel product={selectedProduct} />}>
      <div className="space-y-2">
        <WorkflowLane />
        <div className="grid gap-2 lg:grid-cols-[250px_minmax(0,1fr)]">
          <WorkflowChecklist />
          <div className="min-w-0 space-y-2">
            <ProductTable
              onSelectProduct={setSelectedProductId}
              products={products}
              selectedProductId={selectedProduct.id}
            />
            <ProductPreviewCard product={selectedProduct} />
          </div>
        </div>
      </div>
    </WorkspaceThreePanel>
  );
}
