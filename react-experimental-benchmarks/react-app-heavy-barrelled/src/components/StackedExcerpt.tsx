import { Typography } from '@mui/material';
import { Heavy0933 } from '../barrel-components';

export interface StackedExcerptProps {
  text?: string;
}

export function StackedExcerpt({ text = 'StackedExcerpt' }: StackedExcerptProps) {
  return (
    <>
      <Heavy0933 />
      {<Typography>{text}</Typography>}
    </>
  );
}
