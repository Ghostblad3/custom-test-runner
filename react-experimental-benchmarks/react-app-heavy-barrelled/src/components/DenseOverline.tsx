import { Typography } from '@mui/material';
import { Heavy0508 } from '../barrel-components';

export interface DenseOverlineProps {
  text?: string;
}

export function DenseOverline({ text = 'DenseOverline' }: DenseOverlineProps) {
  return (
    <>
      <Heavy0508 />
      {<Typography>{text}</Typography>}
    </>
  );
}
