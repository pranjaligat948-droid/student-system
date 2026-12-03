import Header from "./components/Header";
import Footer from "./components/footer";
import StudentCard from "./components/StudentCard";
import './App.css';
import students from "./Data/student";
import{useState}from "react";


function App() 
{

const[selectedStudent,setSelectedStudent]= useState(null);


const[search, setSearch] = useState(""); 
const[showform, setShowForm] = useState(false);

const[studentList, setStudentList] = useState(students);
const[editStudent, setEditStudent] = useState(null);
// const[deleteStudent, setDeleteStudent] = useState(null);


const[name, setName] = useState("");
const[age, setAge] = useState("");
const[email, setEmail] = useState("");
const[course, setCourse] = useState("");
const[city, setCity] = useState("");
const[mobile, setMobile] = useState("");
const[image, setImage] = useState("");

  // const filteredStudent =students.filter((student) => {
  //   return student.name.toLowerCase().includes(search.toLowerCase());
  // });

const filteredStudent = studentList.filter((student) => {
  return (student.name || "").toLowerCase().includes(search.toLowerCase());
});

const handleView = (id) => {

console.log("Clicked Student Id:",id);
console.log("All Students",students);


//   const student= student.find((item) => item.id ===id);
//   setSelectedStudent(Student);
// };
// const [selectedStudent, setSelectedStudent] = useState(null);
// const handleView = (id) => {

  const Student = student.find((item) => item.id === id);

  //  console.log("Selected student:",student)
  setSelectedStudent(Student);
};

const handleEdit = (id) => {
  const student= studentList.find((item) => item.id === id);
  setEditStudent(student);
  // setShowForm(true);
}

  const handleUpdateStudent = () => {
    const updatedStudents= studentList.map((student) => {
      if(student.id === editStudent.id){
        return editStudent;
      }
      return student;
    });
    setStudentList(updatedStudents);
    setEditStudent(null);
    alert("Student updated successfully");
  };


const handleDeleteStudent = (id) => {
  setStudentList((list) =>
    list.filter((student) => student.id !== id)
  );
  alert("Student deleted successfully");
};

const handleClose = () => {
  setSelectedStudent(null);

};

// const handleAddStudent = () => {
//   const newStudent = {
//     id: Date.now(),
//     name: name,
//     age: age,
//     email: email,
//     course: course,
//     city: city,
//     mobile: mobile,
//     // image:"/image/default.jpg"
//     image: image ? URL.createObjectURL(image) : "/image/default.jpg"
  
//   };


  const handleAddStudent = () => {
  const newStudent = {
    id: Date.now(),
    name:name,
    age:age,
    email:email,
    course:course,
    city:city,
    mobile:mobile,
    image: image ? URL.createObjectURL(image) : "/image/default.jpg",
  };

  setStudentList([...studentList, newStudent]);
  setName("");
  setAge("");
  setEmail("");
  setCourse("");
  setCity("");
  setMobile("");
  setImage("");
  setShowForm(false);
};

return (
    <div>
      <Header/>
      {/* <h1>Student Management </h1> */}
   
    <br></br>
      <p>👨‍🎓welcome to our Student Management System👨‍🎓</p>
      <br></br>

    {/* <button onClick={() => setShowForm(!showform)}>Add New Student</button> */}

    <button onClick={()=> 
    {console.log("Add student");
      setShowForm(true)}}>
      Add New Student</button>  

      <br></br>
      <br></br>

     {showform && (
      <div className="student-form">
        <h2>Add New Student</h2>
        <input type="text" placeholder=" Enter student Name" value={name} onChange={(e) => setName(e.target.value)}/><br></br>
        <input type="number" placeholder="Enter student Age" value={age} onChange={(e) => setAge(e.target.value)}/><br></br>
        <input type="text" placeholder="Enter student Email" value={email} onChange={(e) => setEmail(e.target.value)}/><br></br>
        <input type="text" placeholder="Enter student Course" value={course} onChange={(e) => setCourse(e.target.value)}/><br></br>
        <input type="text" placeholder="Enter student City" value={city} onChange={(e) => setCity(e.target.value)}/><br></br>
        <input type="number" placeholder="Enter student Mobile No" value={mobile} onChange={(e) => setMobile(e.target.value)}/><br></br>


        <label> student image</label><br></br>
        <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])}/><br></br>



        {/* <button>Submit</button> */}
         {/* <button>Add Student</button> */}
    {/* <button onClick={() => setShowForm(false)}>Cancel</button> */}

    <button onClick={handleAddStudent}>Add Student</button>
    <button onClick={() => setShowForm(false)}>Cancel</button>

      </div>

     )
    }
    
    {editStudent&&(
      <div className="student-form">
        <h2>Edit Student Details</h2>

        <input type="text"
         placeholder="Enter student Name" 
         value={editStudent.name} 
         onChange={(e) => 
         setEditStudent({...editStudent, name: e.target.value})
         }/> 

        <input type="number"
         placeholder="Enter student Age" 
         value={editStudent.age} 
         onChange={(e) => 
         setEditStudent({...editStudent, age: e.target.value})
         }/>

        <input type="text" 
        placeholder="Enter student Email"
         value={editStudent.email} 
         onChange={(e) => 
         setEditStudent({...editStudent, email: e.target.value})
         }/>

        <input type="text" 
        placeholder="Enter student Course" 
        value={editStudent.course} 
        onChange={(e) => 
        setEditStudent({...editStudent, course: e.target.value})
        }/>

        <input type="text" 
        placeholder="Enter student City" 
        value={editStudent.city} 
        onChange={(e) => 
        setEditStudent({...editStudent, city: e.target.value})
        }/>

        <input type="number"
         placeholder="Enter student Mobile No"
          value={editStudent.mobile}
           onChange={(e) =>
            setEditStudent({...editStudent, mobile: e.target.value})
            }/>
            <br></br>

            <label>update student image</label>
            <br></br>
            <input type="file"
              accept="image/*"
              onChange={(e) =>
                setEditStudent({...editStudent, image: e.target.files
                  [0]? URL.createObjectURL(e.target.files[0]): editStudent.image

                })
              }
            />
              
              <img src={editStudent.image}
              alt={editStudent.name}
              width="100"

              />

              <button onClick={handleUpdateStudent}>
                Update Student
              </button>

              <button onClick={() => setEditStudent(null)}>
                Cancel
              </button>



      </div>
    )
  }


     
   < br></br>
      <input type="text"
      placeholder="Search student" 
      value={search} 
      onChange={(e)=>setSearch(e.target.value)}/>



      <div className="Student-container">
    
        {filteredStudent.map((student) => (

          <StudentCard
            key={student.id}
            id={student.id}
            name={student.name}
            age={student.age}
            email={student.email}
            course={student.course}
           
            city={student.city}
            image={student.image}
             mobile={student.mobile}
            
            onView={handleView}
            onEdit={handleEdit}
            onDelete={handleDeleteStudent}
            /> 
        ))}

          
        </div>

        {filteredStudent.length === 0 && (
          <h3>no studend found</h3>
        )}
    

      {selectedStudent && (
        <div className="Profile-details">
          <h2>Student Full Details</h2>
          
          <img src={selectedStudent.image} alt={selectedStudent.name}/>

          <h3>{selectedStudent.name}</h3>
          <p>Student Id:{selectedStudent.id}</p>
          <p>
            course:{selectedStudent.course}
          </p>
          <p>Mob No:{selectedStudent.mobile}</p>
          <p>City:{selectedStudent.city}</p>
          
          <button onClick={handleClose}>
           Close Profile
          </button>
          </div>

      )
      
      }
      
      <Footer/>
    </div>
  );
}
export default App;

