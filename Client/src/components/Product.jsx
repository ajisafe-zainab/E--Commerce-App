import {
  FavoriteBorderOutlined,
  SearchOutlined,
  ShoppingCartOutlined,
} from "@material-ui/icons";
import React from "react";
import styled from "styled-components";
const InfoContainer = styled.div`
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.4);
  position: absolute;
  z-index: 3;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
`;
const Container = styled.div`
  height: 280px;
  min-width: 350px;
  margin: 5px;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f5fbfd;
  overflow: hidden;
  position: relative;
  //Note that infoContainer should be declaared before Container in order to be accessed in container
  &:hover ${InfoContainer} {
    opacity: 1;
  }
`;
const ImageContainer = styled.img`
  width: 75%;
  z-index: 2;
`;
const Circle = styled.div`
  width: 400px;
  height: 400px;
  border-radius: 50%;
  background-color: white;
  position: absolute;
`;
// const InfoContainer = styled.div`
// width:100%;
// height:100%;
// background-color:gray;
// position:absolute;
// z-index:3;
// display:flex;
// align-items:center;
// justify-content:center;
// opacity:0;
po
// `;
const Icons = styled.div`
  width: 40px;
  height: 40px;
  background-color: white;
  margin: 10px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition:all 0.5s ease &:hover {
    background-color: #e9f5f5;
    transform: scale(1.1);
  }
`;

const Product = ({ item }) => {
  return (
    <Container>
      <Circle />
      <ImageContainer src={item.image}/>
      <InfoContainer>
        <Icons>
          <FavoriteBorderOutlined />
        </Icons>
        <Icons>
          <ShoppingCartOutlined />
        </Icons>
        <Icons>
          <SearchOutlined />
        </Icons>
      </InfoContainer>
    </Container>
  );
};

export default Product;
