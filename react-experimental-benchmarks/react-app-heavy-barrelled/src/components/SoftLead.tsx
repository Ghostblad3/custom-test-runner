import { Typography } from '@mui/material';
import { Heavy0204 } from '../barrel-components';

export interface SoftLeadProps {
  text?: string;
}

export function SoftLead({ text = 'SoftLead' }: SoftLeadProps) {
  return (
    <>
      <Heavy0204 />
      {<Typography>{text}</Typography>}
    </>
  );
}
