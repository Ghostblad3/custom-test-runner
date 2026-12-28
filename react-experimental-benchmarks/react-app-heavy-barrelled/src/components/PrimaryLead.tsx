import { Typography } from '@mui/material';
import { Heavy0766 } from '../barrel-components';

export interface PrimaryLeadProps {
  text?: string;
}

export function PrimaryLead({ text = 'PrimaryLead' }: PrimaryLeadProps) {
  return (
    <>
      <Heavy0766 />
      {<Typography>{text}</Typography>}
    </>
  );
}
