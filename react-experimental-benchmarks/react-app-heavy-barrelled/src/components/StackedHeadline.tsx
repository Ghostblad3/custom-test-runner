import { Typography } from '@mui/material';
import { Heavy0492 } from '../barrel-components';

export interface StackedHeadlineProps {
  text?: string;
}

export function StackedHeadline({ text = 'StackedHeadline' }: StackedHeadlineProps) {
  return (
    <>
      <Heavy0492 />
      {<Typography>{text}</Typography>}
    </>
  );
}
