import { Typography } from '@mui/material';
import { Heavy0820 } from '../barrel-components';

export interface InlineLeadProps {
  text?: string;
}

export function InlineLead({ text = 'InlineLead' }: InlineLeadProps) {
  return (
    <>
      <Heavy0820 />
      {<Typography>{text}</Typography>}
    </>
  );
}
