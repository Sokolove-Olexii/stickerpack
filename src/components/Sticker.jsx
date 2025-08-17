import styled from "styled-components";

const MainDiv = styled.div`
  cursor: pointer;
  text-align: center;
`;

export default function Sticker({ img, label, onClick }) {
  return (
    <MainDiv onClick={() => onClick(label)}>
      <img src={img} alt={label}></img>
      <p>{label}</p>
    </MainDiv>
  );
}
