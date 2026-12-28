import { Typography } from '@mui/material';
import { Heavy0237 } from '../barrel-components';

export interface InlinePrefaceProps {
  text?: string;
}

export function InlinePreface({ text = 'InlinePreface' }: InlinePrefaceProps) {
  return (
    <>
      <Heavy0237 />
      {<Typography>{text}</Typography>}
    </>
  );
}
