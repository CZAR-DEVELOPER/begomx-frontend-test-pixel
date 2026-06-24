import SearchbarComponent from "../../components/searchbar/searchbarComponent";
import TabsComponent from "../../components/tabs/tabsComponent";
import TopbarComponent from "../../components/topbar/topbarComponent"
import OrderCardComponent from "./components/orderCard/orderCardComponent";

function CargoOrdersView() {
   const containers = [1, 2, 3, 4, 5, 1,1,1,1,1,1]; 
  return (
    <div>
        <div className="sticky top-0 z-20 bg-black">
          <TopbarComponent title="Cargo Orders" />
          <TabsComponent />
        </div>
        <SearchbarComponent />
        <div className="@container">
          <div className="grid grid-cols-1 @lg:grid-cols-2 @4xl:grid-cols-3 gap-x-8">
            {containers.map((item) => (
              <OrderCardComponent key={item}>
              </OrderCardComponent>
            ))}
          </div>
        </div>
    </div>
    

  )
}

export default CargoOrdersView
