import { StoreRoutePlaceholder } from "@/components/storeflow/store-route-placeholder";
import { storePlaceholderScreens } from "@/lib/storeflow-data";

export default function StoreOverviewPage() {
  return <StoreRoutePlaceholder screen={storePlaceholderScreens.overview} />;
}
