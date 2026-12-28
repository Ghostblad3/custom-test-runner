import { Typography } from '@mui/material';
import { Heavy0484 } from '../barrel-components';

export interface FloatingHintProps {
  text?: string;
}

export function FloatingHint({ text = 'FloatingHint' }: FloatingHintProps) {
  return (
    <>
      <Heavy0484 />
      {<Typography>{text}</Typography>}
    </>
  );
}
