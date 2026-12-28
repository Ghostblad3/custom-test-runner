import { Typography } from '@mui/material';
import { Heavy0070 } from '../barrel-components';

export interface CompactHeadingProps {
  text?: string;
}

export function CompactHeading({ text = 'CompactHeading' }: CompactHeadingProps) {
  return (
    <>
      <Heavy0070 />
      {<Typography>{text}</Typography>}
    </>
  );
}
