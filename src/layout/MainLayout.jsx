import { Outlet } from "react-router-dom";

export default function MainLayout() {
    return(
        <Outlet>
            <div className="w-full bg-pink-300 p-5">
                <h1>EduCourse</h1>
                <ul>
                    <li><a href="">Home</a></li>
                    <li><a href="">About</a></li>
                    <li><a href="">Course</a></li>
                    <li><a href="">Course detail</a></li>
                </ul>
            </div>
            <div>
                <h1>EduCourse</h1>
                <p>All right reserved ©️EduCourse 2021</p>
            </div>
        </Outlet>
    )
}