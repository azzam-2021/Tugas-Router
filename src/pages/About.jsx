import { NavLink } from "react-router"
export default function About() {
    return(
        <>
        <div className="p-5 bg-blue-300 text-white">
            <h1 className="text-center text-3xl font-bold font-mono text-blue-500">About EduCourse</h1>
            <h2 className="text-center font-mono">EduCourse adalah platform pembelajaran yang menyediakan berbagai kursus untuk membantu pengguna meningkatkan pengetahuan dan keterampilan mereka. Dengan materi yang terstruktur dan mudah dipahami, EduCourse memungkinkan siapa saja belajar secara fleksibel kapan saja dan di mana saja. Tujuan kami adalah mendukung proses belajar yang lebih mudah, praktis, dan bermanfaat. 📚</h2>
        </div>
        <NavLink to={"/course"} className={'active:text-red-500'}>Link list course</NavLink>
        </>
    )
}