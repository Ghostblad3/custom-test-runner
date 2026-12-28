import { Typography } from '@mui/material';
import { Heavy0236 } from '../barrel-components';

export interface PrimaryEyebrowProps {
  text?: string;
}

export function PrimaryEyebrow({ text = 'PrimaryEyebrow' }: PrimaryEyebrowProps) {
  return (
    <>
      <Heavy0236 />
      {<Typography>{text}</Typography>}
    </>
  );
}
