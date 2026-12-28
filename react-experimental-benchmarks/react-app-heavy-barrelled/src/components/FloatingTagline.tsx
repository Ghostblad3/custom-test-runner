import { Typography } from '@mui/material';
import { Heavy0077 } from '../barrel-components';

export interface FloatingTaglineProps {
  text?: string;
}

export function FloatingTagline({ text = 'FloatingTagline' }: FloatingTaglineProps) {
  return (
    <>
      <Heavy0077 />
      {<Typography>{text}</Typography>}
    </>
  );
}
