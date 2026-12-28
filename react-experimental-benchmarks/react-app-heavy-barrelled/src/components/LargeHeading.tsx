import { Typography } from '@mui/material';
import { Heavy0718 } from '../barrel-components';

export interface LargeHeadingProps {
  text?: string;
}

export function LargeHeading({ text = 'LargeHeading' }: LargeHeadingProps) {
  return (
    <>
      <Heavy0718 />
      {<Typography>{text}</Typography>}
    </>
  );
}
