import { Typography } from '@mui/material';
import { Heavy0387 } from '../barrel-components';

export interface SoftEyebrowProps {
  text?: string;
}

export function SoftEyebrow({ text = 'SoftEyebrow' }: SoftEyebrowProps) {
  return (
    <>
      <Heavy0387 />
      {<Typography>{text}</Typography>}
    </>
  );
}
