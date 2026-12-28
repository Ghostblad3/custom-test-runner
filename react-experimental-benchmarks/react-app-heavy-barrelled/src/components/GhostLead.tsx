import { Typography } from '@mui/material';
import { Heavy0620 } from '../barrel-components';

export interface GhostLeadProps {
  text?: string;
}

export function GhostLead({ text = 'GhostLead' }: GhostLeadProps) {
  return (
    <>
      <Heavy0620 />
      {<Typography>{text}</Typography>}
    </>
  );
}
