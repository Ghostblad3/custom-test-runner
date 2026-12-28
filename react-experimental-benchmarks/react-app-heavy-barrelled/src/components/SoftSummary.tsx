import { Typography } from '@mui/material';
import { Heavy0730 } from '../barrel-components';

export interface SoftSummaryProps {
  text?: string;
}

export function SoftSummary({ text = 'SoftSummary' }: SoftSummaryProps) {
  return (
    <>
      <Heavy0730 />
      {<Typography>{text}</Typography>}
    </>
  );
}
