import Sticker from "./Sticker";
import styled from "styled-components";

const StickerListDiv = styled.div`
  display: flex;
  gap: 50px;
  align-items: center;
  justify-content: center;
  margin-bottom: 25px;
`;

export default function StickerList({ stickers, onStickerClick }) {
  return (
    <StickerListDiv>
      {stickers.map((sticker, index) => (
        <Sticker
          key={index}
          img={sticker.img}
          label={sticker.label}
          onClick={onStickerClick}
        />
      ))}
    </StickerListDiv>
  );
}
