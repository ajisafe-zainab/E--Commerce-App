import {
  Facebook,
  Instagram,
  Mail,
  Phone,
  Pinterest,
  Room,
  Twitter,
} from "@material-ui/icons";
import React from "react";
import styled from "styled-components";
const Container = styled.div`
  display: flex;
  justify-content: space-between;
  margin: 20px;
`;
const Left = styled.div`
  flex: 1;
  padding: 20px;
`;
const Logo = styled.h1``;
const Description = styled.p`
  margin: 20px 0px;
`;
const SocialContainer = styled.div`
  display: flex;
`;
const SocialIcon = styled.div`
margin-right:20px;
width:40px;
height:40px;
background-color:#${(props) => props.color};
 color:white;
 border-radius:50%;
 display:flex;
 justify-content:center;
 align-items:center;
`;
const Center = styled.div`
  flex: 1;
  padding:20px;
`;
const Title = styled.h3`
margin-bottom:20px;
`;
const Links = styled.ul`
display:flex;
flex-wrap:wrap;
list-style: none;
margin:0;
padding:0;
`;
const LinkItem = styled.li`
width:50%;
margin-bottom:10px;
`;
const Right = styled.div`
  flex: 1;
  padding:20px;
`;
const ContactItem = styled.div`
margin-bottom:20px;
display:flex;
align-items:center;
`;
const Payment = styled.img``;

const Footer = () => {
  return (
    <Container>
      <Left>
        <Logo>ZaynThread</Logo>
        <Description>
          Deaalers in all kind of dresses that represents the confidence of both
          Male and Female.
        </Description>
        <SocialContainer>
          <SocialIcon color="3B5999">
            <Facebook />
          </SocialIcon>
          <SocialIcon color="E4405F">
            <Instagram />
          </SocialIcon>
          <SocialIcon color="55ACEE">
            <Twitter />
          </SocialIcon>
          <SocialIcon color="E60023">
            <Pinterest />
          </SocialIcon>
        </SocialContainer>
      </Left>
      <Center>
        <Title>Useful Links</Title>
        <Links>
          <LinkItem>Home</LinkItem>
          <LinkItem>Cart</LinkItem>
          <LinkItem>Men Fashion</LinkItem>
          <LinkItem>Women Fashion</LinkItem>
          <LinkItem>Accessories</LinkItem>
          <LinkItem>Contact</LinkItem>
          <LinkItem>WishLists</LinkItem>
          <LinkItem>Terms</LinkItem>
        </Links>
      </Center>
      <Right>
        <ContactItem>
          {" "}
          <Room  style={{marginRight:'10px'}}/>
          Ibadan,Ikeja,Nigeria.
        </ContactItem>
        <ContactItem>
          {" "}
          <Phone />
          +1-234-567-890
        </ContactItem>
        <ContactItem>
          <Mail />
          Contact@zaynthreads.com
        </ContactItem>
        <Payment src="https://i.ibb.co/Qfvn4z6/payment.png"/>
      </Right>
    </Container>
  );
};

export default Footer;
