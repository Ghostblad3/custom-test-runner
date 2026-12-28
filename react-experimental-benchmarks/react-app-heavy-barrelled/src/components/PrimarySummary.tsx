import { Typography } from '@mui/material';
import { Heavy0448 } from '../barrel-components';

export interface PrimarySummaryProps {
  text?: string;
}

export function PrimarySummary({ text = 'PrimarySummary' }: PrimarySummaryProps) {
  return (
    <>
      <Heavy0448 />
      {<Typography>{text}</Typography>}
    </>
  );
}
