import { useSetRecoilState } from "recoil";
import { slideBarOpen } from "../store/atoms/atom";

export function Navbar() {
    const setOpen = useSetRecoilState(slideBarOpen);

    function handleSlideBarClick() {
        setOpen(true)
    }
    return (
        <div className="flex justify-between items-center gap-1 sm:py-3 py-2 sm:px-8 px-4 shadow-md">

            <div className="flex sm:gap-2 gap-1 items-center">
                <button className="cursor-pointer md:hidden" onClick={handleSlideBarClick}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="3" y="5" width="18" height="2.5" fill="black" />
                        <rect x="3" y="10.75" width="18" height="2.5" fill="black" />
                        <rect x="3" y="16.5" width="18" height="2.5" fill="black" />
                    </svg>
                </button>
                <p className="text-[#1A181E] sm:text-2xl text-lg font-medium">Payouts</p>
                <div className="flex gap-1 text-[#4D4D4D] ">
                    <svg className="cursor-pointer" width="30px" height="25px" viewBox="-5.04 -5.04 34.08 34.08" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round" stroke="#000000" stroke-width="0.096"></g><g id="SVGRepo_iconCarrier"> <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#000000" stroke-width="1.152" stroke-linecap="round" stroke-linejoin="round"></path> <path d="M9 9C9 5.49997 14.5 5.5 14.5 9C14.5 11.5 12 10.9999 12 13.9999" stroke="#000000" stroke-width="1.152" stroke-linecap="round" stroke-linejoin="round"></path> <path d="M12 18.01L12.01 17.9989" stroke="#000000" stroke-width="1.152" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
                    <div className="hidden md:block"> How its works</div>
                </div>
            </div>

            <div className=" rounded-md shadow-sm flex sm:gap-2  py-2 sm:px-6 px-1 bg-[#ededed] min-w-10 sm:w-[400px]">
                <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#c6c6c6"><path d="M784-120 532-372q-30 24-69 38t-83 14q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l252 252-56 56ZM380-400q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z" /></svg>
                <input className="outline-none min-w-4 sm:w-[400px]" type="text" placeholder="Search features,tutorials,etc" />
            </div>

            <div className="flex items-center gap-1">
                <div className="cursor-pointer rounded-full shadow-sm w-9 h-9 bg-[#E6E6E6] flex items-center justify-center">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5 6C3.89543 6 3 6.89543 3 8V15C3 16.1046 3.89543 17 5 17H8L10.5 20V17H19C20.1046 17 21 16.1046 21 15V8C21 6.89543 20.1046 6 19 6H5Z" fill="#4B4B4B" />
                        <circle cx="9" cy="11.5" r="1.1" fill="#F3E6D1" />
                        <circle cx="12" cy="11.5" r="1.1" fill="#F3E6D1" />
                        <circle cx="15" cy="11.5" r="1.1" fill="#F3E6D1" />
                    </svg>
                </div>
                <div className=" cursor-pointer rounded-full shadow-sm w-9 h-9 bg-[#E6E6E6] flex items-center justify-center">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M6 9L12 15L18 9H6Z" fill="#4B4B4B" />
                    </svg>
                </div>
            </div>

        </div >
    )
}