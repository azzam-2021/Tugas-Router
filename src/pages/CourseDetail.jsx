import { useParams } from "react-router"
import data from "../data/Course.json"

export default function CourseDetail() {
  const { id } = useParams()

  const course = data.kursus.find((item) => item.id === Number(id))

  return (
    <div>
      <h1>{course.nama}</h1>
      <p>{course.Detail}</p>
    </div>
  )
}