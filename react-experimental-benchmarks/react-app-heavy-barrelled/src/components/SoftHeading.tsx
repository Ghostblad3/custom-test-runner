import { Typography } from '@mui/material';
import { Heavy0485 } from '../barrel-components';

export interface SoftHeadingProps {
  text?: string;
}

export function SoftHeading({ text = 'SoftHeading' }: SoftHeadingProps) {
  return (
    <>
      <Heavy0485 />
      {<Typography>{text}</Typography>}
    </>
  );
}
