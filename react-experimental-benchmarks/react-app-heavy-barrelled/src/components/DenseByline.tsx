import { Typography } from '@mui/material';
import { Heavy0488 } from '../barrel-components';

export interface DenseBylineProps {
  text?: string;
}

export function DenseByline({ text = 'DenseByline' }: DenseBylineProps) {
  return (
    <>
      <Heavy0488 />
      {<Typography>{text}</Typography>}
    </>
  );
}
