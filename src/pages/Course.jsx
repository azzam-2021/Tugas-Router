import { Link } from "react-router";
import data from "../data/Course.json"
export default function Course() {
    return (
    <div className="grid grid-cols-4 gap-4">
      {data.kursus.map((item) => (
        <Link to={`/course/${item.id}`} key={item.id}>
          <div className="w-60 bg-blue-600 rounded-2xl text-center p-10">
            <h1 className="text-2xl text-blue-100 font-bold">{item.nama}</h1>
            <p className="text-gray-200">{item.mode}</p>
        </div>
        </Link>
      ))}
    </div>
  );
}