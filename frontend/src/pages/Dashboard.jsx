import {Appbar} from "../components/appbar";
import {Balance} from "../components/balance";
import {Users} from "../components/users";
export default function Dashboard(){
    return <div>
            
            <Appbar></Appbar>
            <div>
        
            <Balance value={5467}></Balance>
            
            </div>
            <div>
                <Users></Users>
            </div>
    </div>
}