import { Typography } from '@mui/material';

export interface GhostTaglineProps {
  text?: string;
}

export function GhostTagline({ text = 'GhostTagline' }: GhostTaglineProps) {
  return <Typography>{text}</Typography>;
}
