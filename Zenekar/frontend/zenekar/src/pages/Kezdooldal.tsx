import { NavLink } from "react-router-dom";

export default function Kezdooldal(){
    return(
        <div>
            <div>
                <h1>A rock zene nagy csapatai</h1>
            </div>

            <div>
                <NavLink to="/NagyCsapatai">
                        Együtesek adatai
                </NavLink>

                <NavLink to="EgyutesFeltoltes">
                        Együtesek adatainak feltöltése
                </NavLink>
            </div>
        </div>
    )   
}