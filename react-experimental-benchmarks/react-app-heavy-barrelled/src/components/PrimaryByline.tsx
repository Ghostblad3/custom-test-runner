import { Typography } from '@mui/material';
import { Heavy0756 } from '../barrel-components';

export interface PrimaryBylineProps {
  text?: string;
}

export function PrimaryByline({ text = 'PrimaryByline' }: PrimaryBylineProps) {
  return (
    <>
      <Heavy0756 />
      {<Typography>{text}</Typography>}
    </>
  );
}
