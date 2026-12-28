import { Typography } from '@mui/material';
import { Heavy0787 } from '../barrel-components';

export interface GhostExcerptProps {
  text?: string;
}

export function GhostExcerpt({ text = 'GhostExcerpt' }: GhostExcerptProps) {
  return (
    <>
      <Heavy0787 />
      {<Typography>{text}</Typography>}
    </>
  );
}
