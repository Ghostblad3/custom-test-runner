import { Typography } from '@mui/material';
import { Heavy0214 } from '../barrel-components';

export interface FloatingEyebrowProps {
  text?: string;
}

export function FloatingEyebrow({ text = 'FloatingEyebrow' }: FloatingEyebrowProps) {
  return (
    <>
      <Heavy0214 />
      {<Typography>{text}</Typography>}
    </>
  );
}
