import { Typography } from '@mui/material';
import { Heavy0162 } from '../barrel-components';

export interface SubtleLeadProps {
  text?: string;
}

export function SubtleLead({ text = 'SubtleLead' }: SubtleLeadProps) {
  return (
    <>
      <Heavy0162 />
      {<Typography>{text}</Typography>}
    </>
  );
}
