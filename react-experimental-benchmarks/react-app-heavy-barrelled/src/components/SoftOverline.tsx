import { Typography } from '@mui/material';
import { Heavy0392 } from '../barrel-components';

export interface SoftOverlineProps {
  text?: string;
}

export function SoftOverline({ text = 'SoftOverline' }: SoftOverlineProps) {
  return (
    <>
      <Heavy0392 />
      {<Typography>{text}</Typography>}
    </>
  );
}
