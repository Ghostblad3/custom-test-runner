import { Typography } from '@mui/material';
import { Heavy0943 } from '../barrel-components';

export interface InlineHeadingProps {
  text?: string;
}

export function InlineHeading({ text = 'InlineHeading' }: InlineHeadingProps) {
  return (
    <>
      <Heavy0943 />
      {<Typography>{text}</Typography>}
    </>
  );
}
