const CourseInfo =(props) => {
  console.log("IT gets through")
  return (
    <div>
    <p> {props.part} {props.excercise}</p>
    </div>
  )
}

const App = () => {
  const course = "Half Stack application development"
  const part1 = "Fundamentals of React"
  const excercises1 = 10
  const part2 = "Using props to pass data"
  const excercises2 = 7
  const part3 = "State of a component"
  const excercises3 = 14

  return (
    <div>
      <><h1>{course}</h1></>
      <CourseInfo part = {part1} excercise = {excercises1}/>
      <CourseInfo part = {part2} excercise = {excercises2}/>
      <CourseInfo part = {part3} excercise = {excercises3}/>
      <><p> Number of excercises {excercises1 + excercises2 + excercises3}</p></>
    </div>
  )
}

export default App