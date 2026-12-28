import { Typography } from '@mui/material';
import { Heavy0478 } from '../barrel-components';

export interface FloatingLeadProps {
  text?: string;
}

export function FloatingLead({ text = 'FloatingLead' }: FloatingLeadProps) {
  return (
    <>
      <Heavy0478 />
      {<Typography>{text}</Typography>}
    </>
  );
}
