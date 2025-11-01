import React from 'react'
import { Card, Button } from 'react-bootstrap'

const Jobcard = ({title, salary, type}) => {
  return <>
    <Card>
      <Card.Body>
        <Card.Title>{title}</Card.Title>
        <Card.Text>
          <b>SALARY:</b> {salary} <br />
          <b>TYPE:</b> {type} <br />
        </Card.Text>
        <Button variant='primary'>Apply Now</Button>
      </Card.Body>

    </Card>

  </>

}

export default Jobcard