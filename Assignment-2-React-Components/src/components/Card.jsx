
function Card({ name, course, year }) {
  return (
    <div className="card">
      <h3>{name}</h3>
      <p>Course: {course}</p>
      <p>Year: {year}</p>
    </div>
  );
}

export default Card;
