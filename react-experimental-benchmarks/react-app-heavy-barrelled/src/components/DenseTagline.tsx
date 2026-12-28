import { Typography } from '@mui/material';
import { Heavy0695 } from '../barrel-components';

export interface DenseTaglineProps {
  text?: string;
}

export function DenseTagline({ text = 'DenseTagline' }: DenseTaglineProps) {
  return (
    <>
      <Heavy0695 />
      {<Typography>{text}</Typography>}
    </>
  );
}
