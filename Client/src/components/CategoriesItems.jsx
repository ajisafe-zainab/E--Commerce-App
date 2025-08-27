import React from 'react';
import styled from 'styled-components'
const Container = styled.div`
width:100%;
height:100vh;
align-items:center;
justify-content:center;
position:relative;
`;
const ImageContainer = styled.img`
width:100%;
height:100%;
flex-wrap:wrap;
flex:1;

`;
const InfoContainer = styled.div`
position:absolute;
top:50%;
left:30%;
self-align:center;
`;
const Title = styled.h1`
color:white;
font-weight:200px;

`;
const Button = styled.button`
padding:10px;
border:none;
font-size:15px;
font-weight:bolder;
`;
const CategoriesItems = ({item}) => {
  return (
    <div>
      <Container>
        <ImageContainer src={item.image}/>
        <InfoContainer>
          <Title>{item.title}</Title>
          <Button>SHOP NOW</Button>
        </InfoContainer>
      </Container>
    </div>
  )
}

export default CategoriesItems
