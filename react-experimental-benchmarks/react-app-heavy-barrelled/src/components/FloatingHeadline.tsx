import { Typography } from '@mui/material';
import { Heavy0353 } from '../barrel-components';

export interface FloatingHeadlineProps {
  text?: string;
}

export function FloatingHeadline({ text = 'FloatingHeadline' }: FloatingHeadlineProps) {
  return (
    <>
      <Heavy0353 />
      {<Typography>{text}</Typography>}
    </>
  );
}
