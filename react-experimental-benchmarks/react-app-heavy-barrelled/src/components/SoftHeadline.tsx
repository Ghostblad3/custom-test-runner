import { Typography } from '@mui/material';
import { Heavy0674 } from '../barrel-components';

export interface SoftHeadlineProps {
  text?: string;
}

export function SoftHeadline({ text = 'SoftHeadline' }: SoftHeadlineProps) {
  return (
    <>
      <Heavy0674 />
      {<Typography>{text}</Typography>}
    </>
  );
}
