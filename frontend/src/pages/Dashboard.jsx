import { useEffect, useState } from "react";
import { Appbar } from "../components/appbar";
import { Balance } from "../components/balance";
import { Users } from "../components/users";
import axios from "axios";

export default function Dashboard() {
  const [balance, setBalance] = useState(0);

  useEffect(() => {
    axios
      .get("http://localhost:4002/api/v1/account/balance", {
        headers: {
          Authorization: "Bearer " + localStorage.getItem("token")
        }
      })
      .then((res) => {
        setBalance(res.data.balance); 
      })
      .catch((err) => {
        console.error("Error fetching balance:", err);
      });
  }, []);

  return (
    <div>
      <Appbar />
      <div>
        <Balance value={balance} />
      </div>
      <div>
        <Users />
      </div>
    </div>
  );
}
