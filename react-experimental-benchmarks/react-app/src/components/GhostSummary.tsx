import { Typography } from '@mui/material';

export interface GhostSummaryProps {
  text?: string;
}

export function GhostSummary({ text = 'GhostSummary' }: GhostSummaryProps) {
  return <Typography>{text}</Typography>;
}
