import React from 'react'
import { Table } from 'react-bootstrap'
const Jobtable = () => {
const Jobdata = [
  { id: 1,
      title: "Frontend Developer",
      company: "TechVision Pvt. Ltd.",
      location: "Bangalore",
      salary: "₹5–8 LPA",
      type: "Full-time",
      experience: "1–3 years",
      date: "2025-10-25",
},
{ id: 2,
      title: "Backend Engineer",
      company: "CodeWave Solutions",
      location: "Hyderabad",
      salary: "₹6–10 LPA",
      type: "Remote",
      experience: "2–4 years",
      date: "2025-10-28",
},
{ id: 3,
      title: "Digital Marketing Intern",
      company: "BrandBoost",
      location: "Mumbai",
      salary: "₹15,000/month",
      type: "Internship",
      experience: "Fresher",
      date: "2025-10-20",
},
{ id: 4,
      title: "UI/UX Designer",
      company: "Designify Studio",
      location: "Pune",
      salary: "₹4–7 LPA",
      type: "Hybrid",
      experience: "1–2 years",
      date: "2025-10-26",
},
{ id: 5,
      title: "Data Analyst",
      company: "Insight Analytics Ltd.",
      location: "Delhi",
      salary: "₹6–9 LPA",
      type: "Full-time",
      experience: "2–3 years",
      date: "2025-10-27",
}
];




  return <>
  <div className='mt-5'>
  <Table className='table table-dark'>
    <tr>
      <th>ID</th>
      <th>Post</th>
      <th>Company Name</th>
      <th>Location</th>
      <th>Salary</th>
      <th>Description</th>
      <th>Experience</th>
      <th>Date</th>
    </tr>
    {
      Jobdata.map(x=>(
        <tr>
          <td>{x.id}</td>
          <td>{x.title}</td>
          <td>{x.company}</td>
          <td>{x.location}</td>
          <td>{x.salary}</td>
          <td>{x.type}</td>
          <td>{x.experience}</td>
          <td>{x.date}</td>
          
        </tr>
      ))
    }
  </Table>
  </div>
  
  
  </>
}

export default Jobtable