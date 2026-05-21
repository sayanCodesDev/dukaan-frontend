import { RecoilRoot } from "recoil"
import { Navbar } from "./components/navbar"
import { RevenueCard } from "./components/revenueCard"
import { Slidebar } from "./components/slidebar"
import {Transactions} from "./components/transactions"

function App() {
  return (
    <>
      <RecoilRoot>
        <div className="md:flex overflow-hidden">
          <Slidebar name={"Nishyan"} availableCredits={224.10} />
          <main className="flex-1 h-screen overflow-y-auto">
            <Navbar />
            <div className="sm:p-8 p-3 flex flex-col gap-8">
              <RevenueCard amount={40000} numberOfOrders={23} />
              <Transactions />
            </div>
          </main>
        </div>
      </RecoilRoot>
    </>
  )
}

export default App;
