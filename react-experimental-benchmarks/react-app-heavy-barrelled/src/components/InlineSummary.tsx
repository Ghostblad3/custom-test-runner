import { Typography } from '@mui/material';
import { Heavy0433 } from '../barrel-components';

export interface InlineSummaryProps {
  text?: string;
}

export function InlineSummary({ text = 'InlineSummary' }: InlineSummaryProps) {
  return (
    <>
      <Heavy0433 />
      {<Typography>{text}</Typography>}
    </>
  );
}
