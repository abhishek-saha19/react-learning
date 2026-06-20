import { createContext, useState } from "react"
import ComponentB from "./ComponentB.jsx";

export const UserContext = createContext();

function ComponentA(){
  const [user, setUser] = useState("Abhi");

  return(
    <div className="box-container">
      <h1>ComponentA</h1>
      <h3>{`Hello ${user}`}</h3>

      <UserContext.Provider value={user}>
        <ComponentB />
      </UserContext.Provider>
    </div>
  )
}
export default ComponentA