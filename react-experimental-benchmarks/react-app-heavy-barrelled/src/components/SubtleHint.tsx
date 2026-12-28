import { Typography } from '@mui/material';
import { Heavy0882 } from '../barrel-components';

export interface SubtleHintProps {
  text?: string;
}

export function SubtleHint({ text = 'SubtleHint' }: SubtleHintProps) {
  return (
    <>
      <Heavy0882 />
      {<Typography>{text}</Typography>}
    </>
  );
}
