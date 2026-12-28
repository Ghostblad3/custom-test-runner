import { Typography } from '@mui/material';
import { Heavy0440 } from '../barrel-components';

export interface DenseHeadingProps {
  text?: string;
}

export function DenseHeading({ text = 'DenseHeading' }: DenseHeadingProps) {
  return (
    <>
      <Heavy0440 />
      {<Typography>{text}</Typography>}
    </>
  );
}
