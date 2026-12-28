import { Typography } from '@mui/material';
import { Heavy0333 } from '../barrel-components';

export interface SubtleSummaryProps {
  text?: string;
}

export function SubtleSummary({ text = 'SubtleSummary' }: SubtleSummaryProps) {
  return (
    <>
      <Heavy0333 />
      {<Typography>{text}</Typography>}
    </>
  );
}
