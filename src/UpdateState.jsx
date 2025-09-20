import { useState } from "react"

export function UpdateState(){
     const [increment, setIncrement] = useState(0);
     const [decrement, setDecrement] = useState(100);
     const [subjectlist, setSubjectlist] = useState(['Tamil', 'English', 'Maths', 'Science']);
     const [studentlist, setstudentlist] = useState([
          {
               id: '1001',
               name: 'babu',
               department: 'CS'
          },
          {
               id: '1002',
               name: 'Naveen',
               department: 'Bcom'
          },
          {
               id: '1003',
               name: 'Bala',
               department: 'EEE'
          }
     ]);

     const increase1 = () => {
          setIncrement(increment + 1)
     }

     const increase5 = (value) => {
          setIncrement(increment + value)
     }

     return <div>
          <p>Increment: {increment}</p>
          <button onClick={increase1}>Increment+1</button>
          <button onClick={() => increase5(5)}>Increment+5</button>
          <p>Decrement: {decrement}</p>
          <button onClick={() => setDecrement(decrement-1)}>Decrement-1</button>
          <button onClick={() => setDecrement(decrement-5)}>Decrement-5</button>
          <p>Subject List</p>
          <ul>
          {
               (subjectlist && subjectlist.length > 0) ?
                    subjectlist.map((val, inx) => {
                         return <li key={inx}>{val}</li>
                    })
               :
                    <li>No record found</li>
          }
          </ul>
          <button onClick={() => setSubjectlist([...subjectlist, 'Social'])}>Add Subject</button>
          <p>Student List</p>
          <table border={4}>
               <thead>
                    <tr>
                         <td>#</td>
                         <td>Id</td>
                         <td>Name</td>
                         <td>Department</td>
                    </tr>
               </thead>
               <tbody>
          {
               (studentlist && studentlist.length > 0) ?
                    studentlist.map((val, inx) => {
                         const {id, name, department} = val;
                         return <tr key={inx}>
                                   <td>{inx}</td>
                                   <td>{id}</td>
                                   <td>{name}</td>
                                   <td>{department}</td>
                              </tr>
                    })
               :
                    <tr>
                         <td colSpan={4}>No records found</td>
                    </tr>
          }
          </tbody></table>
          <button onClick={() => setstudentlist([...studentlist, {id: "1004", name: "Dinesh", department: "Mech"}])}>Add Student</button>
     </div>
}