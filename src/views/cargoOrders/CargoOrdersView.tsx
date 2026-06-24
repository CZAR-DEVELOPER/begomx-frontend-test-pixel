import { useMemo, useState } from "react";
import SearchbarComponent from "../../components/searchbar/searchbarComponent";
import TabsComponent from "../../components/tabs/tabsComponent";
import type { TabOption } from "../../components/tabs/tabsComponent";
import TopbarComponent from "../../components/topbar/topbarComponent";
import OrderCardComponent from "./components/orderCard/orderCardComponent";
import LoadingComponent from "../../components/loading/loadingComponent";
import { useGetUpcomingOrders } from "../../hooks/getUpcomingOrdersHook";
import { OrderStatus } from "../../models/orderUpcomingModel";
import type { OrderUpcomingModel } from "../../models/orderUpcomingModel";

function matchesTab(order: OrderUpcomingModel, tab: TabOption): boolean {
  const now = Date.now();
  switch (tab) {
    case "Upcoming":
      return order.status === OrderStatus.Assigned;
    case "Completed":
      return order.status === OrderStatus.PickupCompleted;
    case "Past":
      return order.endDate < now;
  }
}

function CargoOrdersView() {
  const { orders, loading, error } = useGetUpcomingOrders();
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<TabOption>("Upcoming");

  const filteredOrders = useMemo(
    () =>
      orders
        .filter((order) => matchesTab(order, activeTab))
        .filter((order) =>
          order.orderNumber.toLowerCase().includes(search.trim().toLowerCase())
        ),
    [orders, activeTab, search]
  );

  if (loading) {
    return <LoadingComponent className="min-h-[80vh]" />;
  }

  return (
    <div>
      <div className="sticky top-0 z-20 bg-black">
        <TopbarComponent title="Cargo Orders" />
        <TabsComponent value={activeTab} onChange={setActiveTab} />
      </div>

      <SearchbarComponent value={search} onChange={setSearch} />

      {error && <p className="text-red-400">Error: {error}</p>}

      <div className="@container">
        <div className="grid grid-cols-1 @lg:grid-cols-2 @4xl:grid-cols-3 gap-x-8">
          {filteredOrders.map((order) => (
            <OrderCardComponent key={order.id} order={order} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default CargoOrdersView;
