export function Balance({value}){
    return <div className="flex flex-row justify-center items-center bg-slate-100 h-15 mt-10 mxy-10 ">
        <div className="font-bold flex flex-col justify-center text-xl">
            Rupin Wallet balance :
        </div>
        <div className="ml-2 font-bold flex flex-col justify-center">
            ₹{value}
        </div>



    </div>
}