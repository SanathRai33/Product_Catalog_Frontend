import { NavLink } from "react-router-dom";
import './Admin.css'
const Mannav = () => {
    return(
        <div className="nav2" >
          <NavLink to="Form" >
  <button type="button" className="logout">ADD</button>
</NavLink>

        </div>
    )
}
export default Mannav