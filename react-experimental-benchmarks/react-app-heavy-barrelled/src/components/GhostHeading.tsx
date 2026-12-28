import { Typography } from '@mui/material';
import { Heavy0423 } from '../barrel-components';

export interface GhostHeadingProps {
  text?: string;
}

export function GhostHeading({ text = 'GhostHeading' }: GhostHeadingProps) {
  return (
    <>
      <Heavy0423 />
      {<Typography>{text}</Typography>}
    </>
  );
}
