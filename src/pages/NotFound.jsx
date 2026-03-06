import { NavLink } from "react-router"
export default function NotFound() {
    return(
        <div className="text-center">
            <h1 className="text-3xl text-red-500 font-bold">EROR 404</h1>
            <h2>Halaman tidak ditemukan, carilah yg lain kek!</h2>
            <NavLink to={"/"} className={'active:text-red-500'}>Back to home</NavLink>
        </div>
    )
}