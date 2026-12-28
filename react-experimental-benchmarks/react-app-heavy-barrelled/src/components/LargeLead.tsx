import { Typography } from '@mui/material';
import { Heavy0424 } from '../barrel-components';

export interface LargeLeadProps {
  text?: string;
}

export function LargeLead({ text = 'LargeLead' }: LargeLeadProps) {
  return (
    <>
      <Heavy0424 />
      {<Typography>{text}</Typography>}
    </>
  );
}
