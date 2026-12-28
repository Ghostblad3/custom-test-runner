import { Typography } from '@mui/material';
import { Heavy0179 } from '../barrel-components';

export interface PrimaryHeadlineProps {
  text?: string;
}

export function PrimaryHeadline({ text = 'PrimaryHeadline' }: PrimaryHeadlineProps) {
  return (
    <>
      <Heavy0179 />
      {<Typography>{text}</Typography>}
    </>
  );
}
