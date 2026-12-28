import { Typography } from '@mui/material';
import { Heavy0893 } from '../barrel-components';

export interface StackedHeadingProps {
  text?: string;
}

export function StackedHeading({ text = 'StackedHeading' }: StackedHeadingProps) {
  return (
    <>
      <Heavy0893 />
      {<Typography>{text}</Typography>}
    </>
  );
}
