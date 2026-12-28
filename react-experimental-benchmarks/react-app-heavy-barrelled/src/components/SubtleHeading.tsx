import { Typography } from '@mui/material';
import { Heavy0267 } from '../barrel-components';

export interface SubtleHeadingProps {
  text?: string;
}

export function SubtleHeading({ text = 'SubtleHeading' }: SubtleHeadingProps) {
  return (
    <>
      <Heavy0267 />
      {<Typography>{text}</Typography>}
    </>
  );
}
