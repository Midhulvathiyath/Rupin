export function Button({label,onClick}){
    return <div className="flex justify-center mb-2">
        <button
        onClick={onClick}
        className=" w-full bg-transparent hover:bg-blue-500 text-blue-700 font-semibold hover:text-white py-2 px-25 border border-blue-500 hover:border-transparent rounded">
        {label}</button>
        </div>
    

}