import { use, useContext } from "react";
import { AppContext } from "../context/AppContext";

const Profile =() =>{
    const {user,login,logout} = useContext(AppContext);

return (
    <div>
        <h2>Profile Page </h2>
        <p>User: {user}</p>

        <button onClick={() => login("Ali")}>Login</button>
        <button onClick={logout}>Logout</button>
    </div>
);
}
export default Profile;