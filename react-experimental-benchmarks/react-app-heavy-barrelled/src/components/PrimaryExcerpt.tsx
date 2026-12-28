import { Typography } from '@mui/material';
import { Heavy0029 } from '../barrel-components';

export interface PrimaryExcerptProps {
  text?: string;
}

export function PrimaryExcerpt({ text = 'PrimaryExcerpt' }: PrimaryExcerptProps) {
  return (
    <>
      <Heavy0029 />
      {<Typography>{text}</Typography>}
    </>
  );
}
