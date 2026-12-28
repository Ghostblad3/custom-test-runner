import { Typography } from '@mui/material';
import { Heavy0496 } from '../barrel-components';

export interface DenseEyebrowProps {
  text?: string;
}

export function DenseEyebrow({ text = 'DenseEyebrow' }: DenseEyebrowProps) {
  return (
    <>
      <Heavy0496 />
      {<Typography>{text}</Typography>}
    </>
  );
}
