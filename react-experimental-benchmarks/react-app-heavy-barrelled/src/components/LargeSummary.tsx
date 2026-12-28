import { Typography } from '@mui/material';
import { Heavy0638 } from '../barrel-components';

export interface LargeSummaryProps {
  text?: string;
}

export function LargeSummary({ text = 'LargeSummary' }: LargeSummaryProps) {
  return (
    <>
      <Heavy0638 />
      {<Typography>{text}</Typography>}
    </>
  );
}
