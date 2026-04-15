import styled from "styled-components";

export const Button = styled.button`
    display: flex;
    border: 1px solid bisque;
    width: fit-content;
    border-radius: 10px;
    padding: 5px 10px;
    background-color: bisque;
    color: black;
    box-shadow: 2px 2px 1px rgba(0, 0, 0, 0.05);
    transition: all 0.3s;
    cursor: pointer;

    &:hover {
        transform: translateY(-2px);
    }
    
`;