import { Typography } from '@mui/material';
import { Heavy0776 } from '../barrel-components';

export interface FloatingOverlineProps {
  text?: string;
}

export function FloatingOverline({ text = 'FloatingOverline' }: FloatingOverlineProps) {
  return (
    <>
      <Heavy0776 />
      {<Typography>{text}</Typography>}
    </>
  );
}
