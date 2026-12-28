import { Typography } from '@mui/material';
import { Heavy0957 } from '../barrel-components';

export interface PrimaryTaglineProps {
  text?: string;
}

export function PrimaryTagline({ text = 'PrimaryTagline' }: PrimaryTaglineProps) {
  return (
    <>
      <Heavy0957 />
      {<Typography>{text}</Typography>}
    </>
  );
}
