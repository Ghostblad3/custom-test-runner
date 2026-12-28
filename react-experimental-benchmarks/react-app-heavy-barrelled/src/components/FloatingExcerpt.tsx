import { Typography } from '@mui/material';
import { Heavy0347 } from '../barrel-components';

export interface FloatingExcerptProps {
  text?: string;
}

export function FloatingExcerpt({ text = 'FloatingExcerpt' }: FloatingExcerptProps) {
  return (
    <>
      <Heavy0347 />
      {<Typography>{text}</Typography>}
    </>
  );
}
