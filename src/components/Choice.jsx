import styled from "styled-components";

const MainChoice = styled.div`
  display: flex;
  justify-content: center;
`;

export default function Choice({ selected }) {
  let message;
  if (selected) {
    message = `Ви обрали ${selected}`;
  } else {
    message = "Оберіть стікер";
  }
  return <MainChoice>{message}</MainChoice>;
}
