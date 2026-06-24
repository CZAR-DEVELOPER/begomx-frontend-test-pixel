import { BrowserRouter } from "react-router-dom";
import { AppRouter } from "./router";
import LayoutComponent from "./components/layout/layoutComponent";

function App() {
  return (
    <BrowserRouter>
      <div className="flex justify-center items-center min-h-lvh min-w-lvw">
        <LayoutComponent>
          <main className="w-full h-full">
            <AppRouter />
          </main>
        </LayoutComponent>
      </div>
    </BrowserRouter>
  );
}

export default App;
