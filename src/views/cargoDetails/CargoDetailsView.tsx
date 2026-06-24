import TopbarComponent from "../../components/topbar/topbarComponent"
import DetailsCardComponent from "./components/detailsCard/detailsCardComponent"
import TrackCardComponent from "./components/trackCard/trackCardComponent"
import PickupdataCardComponent from "./components/pickupdataCard/PickupdataCardComponent"

function CargoDetailsView() {

  return (
    <div className="overflow-x-clip -mx-[35px] px-[35px]">
        <div className="sticky top-0 z-20 bg-black">
          <TopbarComponent title="Cargo Orders" />
        </div>

        <div className="@container">
          <div className="grid grid-cols-[minmax(0,1fr)] @lg:grid-cols-[repeat(2,minmax(0,1fr))] gap-x-8 gap-y-[100px]">
            <DetailsCardComponent></DetailsCardComponent>
            <TrackCardComponent></TrackCardComponent>
          </div>
        </div>

        <PickupdataCardComponent />
    </div>

  )
}

export default CargoDetailsView
