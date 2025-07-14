import logo from "./rupinlogo.png";
export function Appbar(){
    return <div className=" shadow h-20 flex justify-between p-3">
        <div className="flex flex-col justify-center ml-3">
              <img src={logo} className="w-30 h-10 object-cover" />

        </div>
        <div className="flex flex-row justify-between">
            <div className="flex flex-col justify-center mr-5">HELLO!  </div>
            <div className="rounded-full h-14 w-14 bg-slate-200 flex flex-col justify-center mr-3">
                <div className=" flex justify-center " >U</div>
            </div>
        </div>
    </div>


}