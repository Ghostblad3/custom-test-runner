import { Typography } from '@mui/material';
import { Heavy0914 } from '../barrel-components';

export interface DensePrefaceProps {
  text?: string;
}

export function DensePreface({ text = 'DensePreface' }: DensePrefaceProps) {
  return (
    <>
      <Heavy0914 />
      {<Typography>{text}</Typography>}
    </>
  );
}
