import { Typography } from '@mui/material';
import { Heavy0111 } from '../barrel-components';

export interface SubtleExcerptProps {
  text?: string;
}

export function SubtleExcerpt({ text = 'SubtleExcerpt' }: SubtleExcerptProps) {
  return (
    <>
      <Heavy0111 />
      {<Typography>{text}</Typography>}
    </>
  );
}
