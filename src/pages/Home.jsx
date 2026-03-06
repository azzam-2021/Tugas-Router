import { NavLink } from "react-router";
import About from "./About";

export default function Home() {
    return(
        <>
        <div className="w-full h-96 bg-blue-300 flex items-center justify-center">
            <div className="text-center">
                <h1 className="text-5xl text-white font-mono font-bold">EduCourse</h1>
                <h2 className="text-white text-2xl">Kursus terbaik khusus anda!</h2>
                <NavLink to={"/about"} className={'active:text-red-500'}>Link About</NavLink>
            </div>
        </div>
        <h1 className="text-black text-2xl font-bold text-center my-10">Kursus unggulan</h1>
        <div className="flex justify-around">
            <div className="w-60 bg-blue-600 rounded-2xl text-center p-10 hover:bg-blue-300">
                <h1 className="text-2xl text-blue-100 font-bold">Pemrograman</h1>
                <p className="text-gray-200">Online / Offline</p>
                <p className="text-white mt-5">Belajar koding mulai dari html, css, js, react dll</p>
            </div>
            <div className="w-60 bg-blue-600 rounded-2xl text-center p-10 hover:bg-blue-300">
                <h1 className="text-2xl text-blue-100 font-bold">Desain Grafis</h1>
                <p className="text-gray-200">Online / Offline</p>
                <p className="text-white mt-5">Belajar membuat desain mulai dari dasar teori sampai penggunaan platform seperti Canva & Figma</p>
            </div>
            <div className="w-60 bg-blue-600 rounded-2xl text-center p-10 hover:bg-blue-300">
                <h1 className="text-2xl text-blue-100 font-bold">Digital Marketing</h1>
                <p className="text-gray-200">Online</p>
                <p className="text-white mt-5">Belajar teori pemasaran digital dan penggunaan teknologi pembantu penjualan digital</p>
            </div>
        </div>
        </>
    )
}