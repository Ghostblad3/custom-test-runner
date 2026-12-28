import { Typography } from '@mui/material';
import { Heavy0347 } from '../barrel-components';

export interface InlineHeadlineProps {
  text?: string;
}

export function InlineHeadline({ text = 'InlineHeadline' }: InlineHeadlineProps) {
  return (
    <>
      <Heavy0347 />
      {<Typography>{text}</Typography>}
    </>
  );
}
