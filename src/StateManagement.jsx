import {useState} from 'react'
export function StateManagement(){
     const [id] = useState(123);
     const [score] = useState(12.5);
     const [subjects] = useState(['Tamil', 'English','Maths']);
     const [students] = useState([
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
          },
     ]);

     return <div>
          <p>id : {id}</p>
          <p>score : {score}</p>
          <p>Subjects</p>
          <ul>
          {
               (subjects && subjects.length > 0)?
                    subjects.map((value, index)=>{
                         return <li key={index}>{value}</li>
                    })
               :
                    <h2>No Records Found</h2>
          }
          </ul>
          <p>Students</p>
          <table border={2}>
               <thead>
                    <tr>
                         <td>#</td>
                         <td>Id</td>
                         <td>Name</td>
                         <td>Department</td>
                    </tr>
               </thead><tbody>
          {
               (students && students.length > 0)?
                    students.map((value, index)=>{
                         const {id, name, department} = value;
                         return  <tr key={index}>
                                   <td>{index + 1}</td>
                                   <td>{id}</td>
                                   <td>{name}</td>
                                   <td>{department}</td>
                              </tr>
                    })
               :
                    <tr><td colSpan={4}>No Records Found</td></tr>
          }
          </tbody></table>
     </div>
}