import { Typography } from '@mui/material';
import { Heavy0893 } from '../barrel-components';

export interface SubtleHeadlineProps {
  text?: string;
}

export function SubtleHeadline({ text = 'SubtleHeadline' }: SubtleHeadlineProps) {
  return (
    <>
      <Heavy0893 />
      {<Typography>{text}</Typography>}
    </>
  );
}
