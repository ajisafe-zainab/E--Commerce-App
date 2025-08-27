import React from 'react'
import styled from 'styled-components'

const Container = styled.div`
height:30px;
color:white;
background-color:teal;
font-size:14px;
font-weight:500px;
display:flex;
justify-content:center;
align-items:center;
`
const Announcement = () => {
  return (
    <div>
      <Container>
        Super Deal! Free Shipping on Orders Over $500.
      </Container>
    </div>
  )
}

export default Announcement
