import { Typography } from '@mui/material';
import { Heavy0664 } from '../barrel-components';

export interface InlineExcerptProps {
  text?: string;
}

export function InlineExcerpt({ text = 'InlineExcerpt' }: InlineExcerptProps) {
  return (
    <>
      <Heavy0664 />
      {<Typography>{text}</Typography>}
    </>
  );
}
