import { Typography } from '@mui/material';
import { Heavy0995 } from '../barrel-components';

export interface PrimaryHintProps {
  text?: string;
}

export function PrimaryHint({ text = 'PrimaryHint' }: PrimaryHintProps) {
  return (
    <>
      <Heavy0995 />
      {<Typography>{text}</Typography>}
    </>
  );
}
