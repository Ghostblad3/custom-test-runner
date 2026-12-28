import { Typography } from '@mui/material';
import { Heavy0752 } from '../barrel-components';

export interface StackedPrefaceProps {
  text?: string;
}

export function StackedPreface({ text = 'StackedPreface' }: StackedPrefaceProps) {
  return (
    <>
      <Heavy0752 />
      {<Typography>{text}</Typography>}
    </>
  );
}
