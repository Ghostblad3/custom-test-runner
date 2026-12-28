import { Typography } from '@mui/material';
import { Heavy0583 } from '../barrel-components';

export interface FloatingPrefaceProps {
  text?: string;
}

export function FloatingPreface({ text = 'FloatingPreface' }: FloatingPrefaceProps) {
  return (
    <>
      <Heavy0583 />
      {<Typography>{text}</Typography>}
    </>
  );
}
