import { Typography } from '@mui/material';
import { Heavy0549 } from '../barrel-components';

export interface FloatingHeadingProps {
  text?: string;
}

export function FloatingHeading({ text = 'FloatingHeading' }: FloatingHeadingProps) {
  return (
    <>
      <Heavy0549 />
      {<Typography>{text}</Typography>}
    </>
  );
}
