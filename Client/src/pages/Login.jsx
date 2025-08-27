
import React from "react";
import styled from "styled-components";
const Container = styled.div`
height:100vh;
width:100vw;
display:flex;
align-items:center;
justify-content:center;
background: linear-gradient(rgba(255,255,255,0.5),rgba(255,255,255,0.5)), url("https://images.pexels.com/photos/6984650/pexels-photo-6984650.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940")center;
background-size:cover;
`;
const Wrapper = styled.div`
width:25%;
padding:20px;
background-color:white;
`;
const Form = styled.form`
display:flex;
flex-direction:column;
`;
const Title = styled.h1`
font-size:20px;
font-weight:300;
`;
const Input = styled.input`
min-width:40%;
margin:10px 0px;
padding:10px;
`;
const Link = styled.a`
font-size:13px;
cursor:pointer;
text-decoration:underline;
margin:5px 0px;
`;
const Button = styled.button`
background-color:teal;
border:none;
width:40%;
padding:15px 20px;
color:white;
cursor:pointer;
margin-bottom:10px;
`;


const Login = () => {
  return (
    <Container>
      <Wrapper>
        <Title>CREATE AN ACCOUNT</Title>
        <Form>
          <Input placeholder="username" />
          <Input placeholder="email"/>
          <Button>SIGN IN </Button>
          <Link>DO NOT REMEMBER THE PASSWORD</Link>
          <Link>CREATE A NEW ACCOUNT</Link>

        </Form>
      </Wrapper>
    </Container>
  );
};

export default Login;
