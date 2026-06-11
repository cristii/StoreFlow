import { StoreRoutePlaceholder } from "@/components/storeflow/store-route-placeholder";
import { storePlaceholderScreens } from "@/lib/storeflow-data";

export default function StoreLaunchQaPage() {
  return <StoreRoutePlaceholder screen={storePlaceholderScreens.qa} />;
}
