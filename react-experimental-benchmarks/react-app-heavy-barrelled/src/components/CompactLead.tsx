import { Typography } from '@mui/material';
import { Heavy0612 } from '../barrel-components';

export interface CompactLeadProps {
  text?: string;
}

export function CompactLead({ text = 'CompactLead' }: CompactLeadProps) {
  return (
    <>
      <Heavy0612 />
      {<Typography>{text}</Typography>}
    </>
  );
}
