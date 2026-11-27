import styled from "styled-components";

export const Page = styled.div`
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #f9f9f9;
    padding: 24px;
    box-sizing: border-box;
`;

export const Card = styled.div`
    width: 100%;
    max-width: 400px;
    background-color: #fff;
    border: 1px solid #e0e0e0;
    border-radius: 16px;
    padding: 40px 36px 32px;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
`;

export const LogoRow = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    margin-bottom: 20px;
`;

export const LogoText = styled.div`
    font-size: 22px;
    font-weight: 700;
    letter-spacing: -0.5px;
    color: #0f0f0f;
`;

export const Title = styled.h1`
    font-size: 24px;
    font-weight: 500;
    text-align: center;
    margin: 0 0 6px;
    color: #0f0f0f;    
`;

export const Subtitle = styled.p`
    font-size: 14px;
    text-align: center;
    color: #606060;
    margin: 0 0 28px;
`;

export const Field = styled.div`
   display: flex;
   flex-direction: column;
   margin-bottom: 18px;
`;

export const Label = styled.label`
    font-size: 13px;
    font-weight: 500;
    color: #0f0f0f;
    margin-bottom: 6px;
`;

export const InputWrapper = styled.div`
    position: relative;
    display: flex;
`;

export const Input = styled.input`
    width: 100%;
    height: 44px;
    padding: 0 14px;
    font-size: 15px;
    color: #0f0f0f;
    border: 1px solid #ccc;
    border-radius: 8px;
    outline: none;
    box-sizing: border-box;
    transition: border-color 0.15s, box-shadow 0.15s;

    &::placeholder {
        color: #090909;
    }
    
    &:focus {
        border-color: #065fd4;
        box-shadow: 0 0 0 1px #065fd4;
    }
`;

export const ToggleButton = styled.button`
    position: absolute;
    right: 10px;
    top: 50%;
    transform: translateY(-50%);
    background: none;
    border: none;
    font-size: 13px;
    font-weight: 500;
    color: #065fd4;
    cursor: pointer;
`;

export const ErrorText = styled.div`
   background: #fdecea;
   color: #b3261e;
   font-size: 13px;
   padding: 10px 12px;
   border-radius: 8px;
   margin-bottom: 18px;
`;

export const Button = styled.button`
    height: 44px;
    background-color: #065fd4;
    color: #fff;
    font-size: 15px;
    font-weight: 500;
    border: none;
    border-radius: 22px;
    cursor: pointer;
    transition: background 0.15s;

    &:hover {
        background: #0556bf;
    }

    &:disabled {
    background: #9bbbe8;
    cursor: not-allowed;
   }
`;

export const Footer = styled.p`
  margin: 24px 0 0;
  text-align: center;
  font-size: 14px;
  color: #606060;
`;

export const LinkText = styled.span`
  color: #065fd4;
  font-weight: 500;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`;