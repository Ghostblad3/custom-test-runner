import { Typography } from '@mui/material';
import { Heavy0081 } from '../barrel-components';

export interface PrimaryHeadingProps {
  text?: string;
}

export function PrimaryHeading({ text = 'PrimaryHeading' }: PrimaryHeadingProps) {
  return (
    <>
      <Heavy0081 />
      {<Typography>{text}</Typography>}
    </>
  );
}
