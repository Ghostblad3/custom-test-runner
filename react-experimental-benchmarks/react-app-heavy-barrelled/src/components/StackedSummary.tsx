import { Typography } from '@mui/material';
import { Heavy0301 } from '../barrel-components';

export interface StackedSummaryProps {
  text?: string;
}

export function StackedSummary({ text = 'StackedSummary' }: StackedSummaryProps) {
  return (
    <>
      <Heavy0301 />
      {<Typography>{text}</Typography>}
    </>
  );
}
