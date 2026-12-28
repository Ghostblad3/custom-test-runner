import { Typography } from '@mui/material';
import { Heavy0825 } from '../barrel-components';

export interface DenseLeadProps {
  text?: string;
}

export function DenseLead({ text = 'DenseLead' }: DenseLeadProps) {
  return (
    <>
      <Heavy0825 />
      {<Typography>{text}</Typography>}
    </>
  );
}
