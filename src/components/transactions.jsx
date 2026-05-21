import { useRecoilValue } from "recoil";
import { transData } from "../store/atoms/atom"

export function Transactions() {
    const data = useRecoilValue(transData);

    return (
        <div className="flex flex-col gap-6 ">
            <div className="font-medium text-xl">
                Transactions | This Month
            </div>
            <div className="flex gap-3">
                <button className=" cursor-pointer flex gap-1 rounded-full bg-[#ededed] text-[#899499] py-1 px-4 ">
                    <p>Payouts</p>
                    <p>(22)</p>
                </button>
                <button className="cursor-pointer flex gap-1 rounded-full bg-[#ededed] text-[#899499] py-1 px-4 ">
                    <p>Refunds</p>
                    <p>(6)</p>
                </button>
            </div>
            <div className="rounded-sm shadow-sm p-3 flex flex-col gap-3">
                <div className="flex justify-between item-center">
                    <div className="border-1 border-[#ededed] flex sm:gap-3 gap-2 rounded-sm py-1 sm:px-4 px-2 min-w-10 sm:w-[302px]">
                        <svg xmlns="http://www.w3.org/2000/svg" height="30px" viewBox="0 -960 960 960" width="30px" fill="#899499"><path d="M784-120 532-372q-30 24-69 38t-83 14q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l252 252-56 56ZM380-400q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z" /></svg>
                        <input className="outline-none min-w-4 sm:w-[400px]" placeholder="Order ID or transaction ID" />
                    </div>
                    <div className="flex gap-3">
                        <button className=" cursor-pointer flex gap-1 py-2 px-3 border-1 border-[#ededed] rounded-sm">
                            <p>Sort</p>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M8 4V16" stroke="#8A8A8A" stroke-width="2" stroke-linecap="round" />
                                <path d="M5.5 13.5L8 16L10.5 13.5" stroke="#8A8A8A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                <path d="M16 20V8" stroke="#8A8A8A" stroke-width="2" stroke-linecap="round" />
                                <path d="M13.5 10.5L16 8L18.5 10.5" stroke="#8A8A8A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                            </svg>
                        </button>
                        <button className=" cursor-pointer flex gap-1 py-2 px-3 border-1 border-[#ededed] rounded-sm">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12 4V14" stroke="#6B6B6B" stroke-width="2.5" stroke-linecap="round" />
                                <path d="M8 10L12 14L16 10" stroke="#6B6B6B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
                                <path d="M6 16V18C6 19.1 6.9 20 8 20H16C17.1 20 18 19.1 18 18V16"
                                    stroke="#6B6B6B"
                                    stroke-width="2.5"
                                    stroke-linecap="round"
                                    stroke-linejoin="round" />
                            </svg>
                        </button>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <div className="min-w-[700px]">
                        <div className="rounded-sm shadow-sm bg-[#ededed] text-black/80 grid grid-cols-5 items-center py-2 px-2" >
                            <p>Order ID</p>
                            <p>Status</p>
                            <p>Transaction ID</p>
                            <p>Refund Date</p>
                            <p>Order Amount</p>
                        </div>
                    </div>
                    <div>
                        {data.map((dat) => {
                            return (
                                <div key={dat.orderId} className="min-w-[700px] rounded-sm text-black/80 grid grid-cols-5 items-center py-2 px-2">
                                    <p>{dat.orderId}</p>
                                    <p>{dat.status}</p>
                                    <p>{dat.transactionId}</p>
                                    <p>{dat.refundData}</p>
                                    <p className="text-right">{dat.orderAmount}</p>
                                </div>
                            )
                        }
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}