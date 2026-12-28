import { Typography } from '@mui/material';

export interface GhostBylineProps {
  text?: string;
}

export function GhostByline({ text = 'GhostByline' }: GhostBylineProps) {
  return <Typography>{text}</Typography>;
}
