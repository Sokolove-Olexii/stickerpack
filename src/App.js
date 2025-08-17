import "./App.css";
import styled from "styled-components";
import React, { useState } from "react";
import stickers from "./data/stickers.json";
import StickerList from "./components/StickerList";
import Choice from "./components/Choice";

const HeaderText = styled.h1`
  display: flex;
  justify-content: center;
`;

function App() {
  const [selected, setSelected] = useState("");

  const hadleStickerClick = (label) => {
    setSelected(label);
  };

  return (
    <div className="App">
      <HeaderText>Стікерпак</HeaderText>
      <StickerList stickers={stickers} onStickerClick={hadleStickerClick} />
      <Choice selected={selected} />
    </div>
  );
}

export default App;
