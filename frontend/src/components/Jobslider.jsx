import React from 'react'
import { Carousel } from 'react-bootstrap'

const Jobslider = () => {
  const Jobdata = [
  { id: 1,
      name: "Frontend Developer", desc:"Builds user interfaces using HTML, CSS, and JavaScript."
},
{ id: 2,
     name: "Backend Engineer", desc:"Manages server logic, databases, and API integrations."
      
},
{ id: 3,
     name: "Digital Marketing Intern", desc:"Supports online campaigns through social media and SEO."  
},
{ id: 4,
     name: "UI/UX Designer", desc:"Designs user-friendly, visually appealing digital interfaces."  
},
{ id: 5,
     name: "Data Analyst", desc:"Analyzes data trends to guide business decisions."  
}
];


  return <>
  <Carousel>
    {Jobdata.map(x=>(
      <Carousel.Item>
        <div className='d-flex flex-column justify-content-center align-items-center' style={{height:"250px", background:"#17dae8ff"
         }}>
          <h3>{x.name}</h3>
          <p>{x.desc}</p>
        </div>
      </Carousel.Item>
    ))}
  </Carousel>
  </>
}

export default Jobslider