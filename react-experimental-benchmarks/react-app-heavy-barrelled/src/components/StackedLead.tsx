import { Typography } from '@mui/material';
import { Heavy0640 } from '../barrel-components';

export interface StackedLeadProps {
  text?: string;
}

export function StackedLead({ text = 'StackedLead' }: StackedLeadProps) {
  return (
    <>
      <Heavy0640 />
      {<Typography>{text}</Typography>}
    </>
  );
}
