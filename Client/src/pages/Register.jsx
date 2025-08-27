import styled from "styled-components";

const Container = styled.div`
height:100vh;
width:100vw;
display:flex;
align-items:center;
justify-content:center;
background: linear-gradient(rgba(255,255,255,0.5),rgba(255,255,255,0.5)), url("https://images.pexels.com/photos/6984661/pexels-photo-6984661.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940")center;
background-size:cover;
`;
const Wrapper = styled.div`
width:40%;
padding:20px;
background-color:white;
`;
const Form = styled.form`
display:flex;
flex-wrap:wrap;
`;
const Title = styled.h1`
font-size:20px;
font-weight:300;
`;
const Inputs = styled.input`
min-width:40%;
margin:20px 10px 0px 0px;
padding:10px;
`;
const Agreement = styled.span`
margin:20px 0px;
font-size:15px;
`;
const Button = styled.button`
background-color:teal;
border:none;
width:40%;
padding:15px 20px;
color:white;
cursor:pointer;
`;

const Register = () => {
  return (
    <Container>
      <Wrapper>
        <Title>CREATE AN ACCOUNT</Title>
        <Form>
          <Inputs placeholder="name" />
          <Inputs placeholder="lastname" />
          <Inputs placeholder="username" />
          <Inputs placeholder="email" />
          <Inputs placeholder="password" />
          <Inputs placeholder="Confirm Password" />
          <Agreement>
            By creating an account,i consent to the processing of my data in
            accordance with the <b>PRIVACY POLICY</b>
          </Agreement>
          <Button>CREATE</Button>
        </Form>
      </Wrapper>
    </Container>
  );
};

export default Register;
