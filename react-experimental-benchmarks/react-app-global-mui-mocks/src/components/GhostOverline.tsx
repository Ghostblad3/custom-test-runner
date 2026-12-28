import { Typography } from '@mui/material';

export interface GhostOverlineProps {
  text?: string;
}

export function GhostOverline({ text = 'GhostOverline' }: GhostOverlineProps) {
  return <Typography>{text}</Typography>;
}
