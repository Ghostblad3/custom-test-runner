import { Typography } from '@mui/material';
import { Heavy0068 } from '../barrel-components';

export interface PrimaryOverlineProps {
  text?: string;
}

export function PrimaryOverline({ text = 'PrimaryOverline' }: PrimaryOverlineProps) {
  return (
    <>
      <Heavy0068 />
      {<Typography>{text}</Typography>}
    </>
  );
}
