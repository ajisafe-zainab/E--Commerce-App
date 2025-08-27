import { Send, SendOutlined } from '@material-ui/icons';
import React from 'react'
import styled from 'styled-components'
const Container = styled.div`
height:60vh;
width:100%;
background-color:pink;
display:flex;
flex-direction:column;
align-items:center;
justify-content:center;
`;
const Title = styled.h1`
margin-bottom:20px;
letter-spacing:3px;
font-size:70px;
`;
const Description = styled.p`
font-size:24px;
font-weight:300px;
margin-bottom:20px;
`;

const InputContainer = styled.div`
width:50%;
height:50px; 
display:flex;
justify-content:space-between;
background:1px solid lightgray;
background-color:white;
`;
const Input = styled.input`
border:none;
padding-left:20px;
flex:8;
`;
const Button = styled.button`
flex:1;
border:none;
background-color:teal;
color:white;
`;



const NewsLetter = () => {
  return (
    <Container>
      <Title>NEWSLETTER</Title>
      <Description>Get Timely Updates From Your Favourite Products</Description>
      <InputContainer>
      <Input type='text' placeholder='Your email'/>
      <Button>
        <Send/>
      </Button>
      </InputContainer>
    </Container>
  )
}

export default NewsLetter
