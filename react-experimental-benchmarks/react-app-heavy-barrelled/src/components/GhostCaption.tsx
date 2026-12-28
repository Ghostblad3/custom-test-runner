import { Typography } from '@mui/material';
import { Heavy0856 } from '../barrel-components';

export interface GhostCaptionProps {
  text?: string;
}

export function GhostCaption({ text = 'GhostCaption' }: GhostCaptionProps) {
  return (
    <>
      <Heavy0856 />
      {<Typography>{text}</Typography>}
    </>
  );
}
