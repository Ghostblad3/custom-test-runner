import { Typography } from '@mui/material';
import { Heavy0469 } from '../barrel-components';

export interface CompactEyebrowProps {
  text?: string;
}

export function CompactEyebrow({ text = 'CompactEyebrow' }: CompactEyebrowProps) {
  return (
    <>
      <Heavy0469 />
      {<Typography>{text}</Typography>}
    </>
  );
}
