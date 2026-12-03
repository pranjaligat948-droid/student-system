
function StudentCard(props) {
  return (
   <div>
<h2>Student Details📑</h2>


        <div className="student-card">
          <img src={props.image} alt={props.name}/>
          <h2>{props.name}</h2>
          <p>Age: {props.age}</p>
          <p>Email: {props.email}</p>
          <p>Course: {props.course}</p>
          <p>City: {props.city}</p>
          <p>Mobile No: {props.mobile}</p>



        <button onClick={() => props.onView(props.id)}>View Details</button>
        <button onClick={() => props.onEdit(props.id)}>Edit student</button>
        <button onClick={() => props.onDelete(props.id)}>Delete student</button>

        </div>


        {/* <button>View Details </button>
        <br></br> */}

</div>
   
  );
}

export default StudentCard;

