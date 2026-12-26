import { NavLink } from "react-router";


const Header = () => {
    return (
        <div>
            <NavLink to='/'>Home</NavLink>
            <NavLink to='/signin'>SignIn</NavLink>
            <NavLink to='/signup'>SignUp</NavLink>
            <NavLink to='/users'>Users</NavLink>
        </div>
    );
};

export default Header;