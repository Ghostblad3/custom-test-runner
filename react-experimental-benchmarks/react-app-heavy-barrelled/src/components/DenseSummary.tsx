import { Typography } from '@mui/material';
import { Heavy0988 } from '../barrel-components';

export interface DenseSummaryProps {
  text?: string;
}

export function DenseSummary({ text = 'DenseSummary' }: DenseSummaryProps) {
  return (
    <>
      <Heavy0988 />
      {<Typography>{text}</Typography>}
    </>
  );
}
