import { Typography } from '@mui/material';
import { Heavy0856 } from '../barrel-components';

export interface DenseHeadlineProps {
  text?: string;
}

export function DenseHeadline({ text = 'DenseHeadline' }: DenseHeadlineProps) {
  return (
    <>
      <Heavy0856 />
      {<Typography>{text}</Typography>}
    </>
  );
}
