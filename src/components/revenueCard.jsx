
export function RevenueCard({ amount, numberOfOrders }) {
    return (
        <div className="flex flex-col gap-4">

            <div className="flex items-center justify-between">
                <div className=" font-medium text-xl">
                    Overview
                </div>
                <button className=" border-1 border-[#ededed] cursor-pointer h-10 rounded-sm  shadow-sm flex items-center justify-center gap-1">
                    <p className="pl-1">This Month</p>
                    <svg className="justify-items-end" xmlns="http://www.w3.org/2000/svg" height="35px" viewBox="0 -960 960 960" width="35px" fill="#515050"><path d="M480-357 240-597l42-42 198 198 198-198 42 42-240 240Z" /></svg>
                </button>
            </div>

            <div className="grid grid-cols-1 gap-2 items-start sm:grid-cols-2 md:grid-cols-3">
                
                <div className="shadow-xl bg-[#136eb4] rounded-lg">
                    <div className="p-4 flex flex-col gap-4">
                        <div className="flex gap-2 text-white">
                            Next Payout
                            <svg width="30px" height="25px" viewBox="-5.04 -5.04 34.08 34.08" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round" stroke="#CCCCCC" stroke-width="0.096"></g><g id="SVGRepo_iconCarrier"> <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#ffffff" stroke-width="1.152" stroke-linecap="round" stroke-linejoin="round"></path> <path d="M9 9C9 5.49997 14.5 5.5 14.5 9C14.5 11.5 12 10.9999 12 13.9999" stroke="#ffffff" stroke-width="1.152" stroke-linecap="round" stroke-linejoin="round"></path> <path d="M12 18.01L12.01 17.9989" stroke="#fefefe" stroke-width="1.152" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
                        </div>
                        <div className="flex justify-between text-white">
                            <div className="text-white text-3xl font-medium">
                                ₹{amount}
                            </div>
                            <div className="text-white underline font-medium flex flex-nowrap place-items-center">
                                {numberOfOrders} Orders
                                <svg className="pt-1" xmlns="http://www.w3.org/2000/svg" height="22px" viewBox="0 -960 960 960" width="20px" fill="#e3e3e3"><path d="m321-80-71-71 329-329-329-329 71-71 400 400L321-80Z" /></svg>
                            </div>
                        </div>
                    </div>
                    <div className="flex justify-between rounded-lg text-white rounded p-2 bg-[#0d4f82]">
                        <div>
                            Next Payment Date:
                        </div>
                        <div>
                            Today, 4:00pm
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-xl flex flex-col">
                    <div className="p-4 flex flex-col gap-4">
                        <div className="flex flex-nowrap gap-2">
                            Amount Pending
                            <svg width="30px" height="25px" viewBox="-5.04 -5.04 34.08 34.08" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round" stroke="#000000" stroke-width="0.096"></g><g id="SVGRepo_iconCarrier"> <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#000000" stroke-width="1.152" stroke-linecap="round" stroke-linejoin="round"></path> <path d="M9 9C9 5.49997 14.5 5.5 14.5 9C14.5 11.5 12 10.9999 12 13.9999" stroke="#000000" stroke-width="1.152" stroke-linecap="round" stroke-linejoin="round"></path> <path d="M12 18.01L12.01 17.9989" stroke="#fefefe" stroke-width="1.152" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
                        </div>
                        <div className="flex justify-between">
                            <div className="text-3xl font-medium">
                                ₹{amount}
                            </div>
                            <div className="text-[#146EB4] underline pt-2 font-medium flex flex-nowrap">
                                {numberOfOrders} orders
                                <svg className="pt-1 " xmlns="http://www.w3.org/2000/svg" height="22px" viewBox="0 -960 960 960" width="20px" fill="#146EB4"><path d="m321-80-71-71 329-329-329-329 71-71 400 400L321-80Z" /></svg>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded shadow-xl flex flex-col sm:col-span-2 md:col-span-1">
                    <div className="p-4 flex flex-col gap-4">
                        <div className="flex flex-nowrap gap-4">
                            Amount Processed
                            <svg width="30px" height="25px" viewBox="-5.04 -5.04 34.08 34.08" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round" stroke="#000000" stroke-width="0.096"></g><g id="SVGRepo_iconCarrier"> <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#000000" stroke-width="1.152" stroke-linecap="round" stroke-linejoin="round"></path> <path d="M9 9C9 5.49997 14.5 5.5 14.5 9C14.5 11.5 12 10.9999 12 13.9999" stroke="#000000" stroke-width="1.152" stroke-linecap="round" stroke-linejoin="round"></path> <path d="M12 18.01L12.01 17.9989" stroke="#fefefe" stroke-width="1.152" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
                        </div>
                        <div className="flex justify-between">
                            <div className="text-3xl font-medium">
                                ₹{amount}
                            </div>
                            <div className="text-[#146EB4] underline pt-2 font-medium flex flex-nowrap">
                                {numberOfOrders} orders
                                <svg className="pt-1 " xmlns="http://www.w3.org/2000/svg" height="22px" viewBox="0 -960 960 960" width="20px" fill="#146EB4"><path d="m321-80-71-71 329-329-329-329 71-71 400 400L321-80Z" /></svg>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

        </div>
    )
}