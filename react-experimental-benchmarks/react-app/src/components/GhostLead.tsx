import { Typography } from '@mui/material';

export interface GhostLeadProps {
  text?: string;
}

export function GhostLead({ text = 'GhostLead' }: GhostLeadProps) {
  return <Typography>{text}</Typography>;
}
