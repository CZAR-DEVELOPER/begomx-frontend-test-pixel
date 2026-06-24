import { useState } from "react";
import TopbarComponent from "../../components/topbar/topbarComponent";
import DetailsCardComponent from "./components/detailsCard/detailsCardComponent";
import TrackCardComponent from "./components/trackCard/trackCardComponent";
import PickupdataCardComponent from "./components/pickupdataCard/PickupdataCardComponent";
import LoadingComponent from "../../components/loading/loadingComponent";
import { useGetOrderDetail } from "../../hooks/getOrderDetailHook";

function CargoDetailsView() {
  const { order, loading, error } = useGetOrderDetail();
  const [selectedIndex, setSelectedIndex] = useState(0);

  if (loading) {
    return <LoadingComponent className="min-h-[80vh]" />;
  }
  if (error || !order) {
    return <p className="text-red-400 py-[40px]">Error: {error ?? "Sin datos"}</p>;
  }

  const selectedDestination = order.destinations[selectedIndex];

  return (
    <div className="overflow-x-clip -mx-[35px] px-[35px]">
      <div className="sticky top-0 z-20 bg-black">
        <TopbarComponent title="Cargo Details" />
      </div>

      <div className="@container">
        <div className="grid grid-cols-[minmax(0,1fr)] @3xl:grid-cols-[repeat(2,minmax(0,1fr))] gap-x-8 gap-y-[100px]">
          <DetailsCardComponent
            order={order}
            selectedIndex={selectedIndex}
            onSelect={setSelectedIndex}
          />
          <TrackCardComponent order={order} />
        </div>
      </div>

      <PickupdataCardComponent
        destination={selectedDestination}
        title={selectedIndex === 0 ? "Pickup Data" : "Dropoff Data"}
      />
    </div>
  );
}

export default CargoDetailsView;
