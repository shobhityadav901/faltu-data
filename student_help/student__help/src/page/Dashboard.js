import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";


export default function Dashboard() {
const navigate = useNavigate();


return (
<div className="box">
<h2>Student Dashboard</h2>
<button onClick={() => navigate("/forum")}>Discussion Forum</button>
<button onClick={() => signOut(auth)}>Logout</button>
</div>
);
}