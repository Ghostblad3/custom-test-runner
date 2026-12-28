import { Typography } from '@mui/material';

export interface GhostHeadlineProps {
  text?: string;
}

export function GhostHeadline({ text = 'GhostHeadline' }: GhostHeadlineProps) {
  return <Typography>{text}</Typography>;
}
