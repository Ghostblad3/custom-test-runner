import { Typography } from '@mui/material';
import { Heavy0008 } from '../barrel-components';

export interface BorderedLeadProps {
  text?: string;
}

export function BorderedLead({ text = 'BorderedLead' }: BorderedLeadProps) {
  return (
    <>
      <Heavy0008 />
      {<Typography>{text}</Typography>}
    </>
  );
}
