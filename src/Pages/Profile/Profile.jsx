import './Profile.css'
import Navbar from '../../Components/Navbar/Navbar'
import { Link } from 'react-router-dom'

export default function Profile({}) {
const data = JSON.parse(localStorage.getItem("form"))

const handelchange=()=>{
    localStorage.removeItem("isLoggedIn")
}

    return (
        <div>
            <Navbar/>
            <div className="profile">
                <h1>User Detalis..,</h1>
                <hr />
                <br />
                <h3>Name:{data.name}</h3>
                <h3>Email:{data.email}</h3>
                <h3>Phone:{data.number}</h3>
                <h3>Address:{data.Address}</h3>
                <hr />
                <br />
                 <Link to={"/login"}><button onClick={handelchange} className='logout-button'><h2>LogOut</h2></button></Link>
            </div>
           
        </div>
    )
}
