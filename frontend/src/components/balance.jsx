export function Balance({value}){
    return <div className="flex flex-row justify-center rounded-full bg-slate-100 h-8 ">
        <div className="font-bold flex flex-col justify-center">
            Rupin Wallet balance :
        </div>
        <div className="ml-2 font-bold flex flex-col justify-center">
            ₹{value}
        </div>



    </div>
}