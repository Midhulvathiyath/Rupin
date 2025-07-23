import logo from "./rupinlogo.png";
export function Appbar(){
    return <div className=" shadow h-30 flex justify-between p-5">
        <div className="flex flex-col justify-center items-center ml-20">
              <img src={logo} className="w-30 h-10 object-cover" />

        </div>
        <div className="flex flex-row justify-between">
            <div className="flex flex-col justify-center mr-15">HELLO!  </div>
            <div className="rounded-full h-14 w-14 bg-slate-200 flex flex-col justify-center mr-13">
                <div className=" flex justify-center " >U</div>
            </div>
        </div>
    </div>


}