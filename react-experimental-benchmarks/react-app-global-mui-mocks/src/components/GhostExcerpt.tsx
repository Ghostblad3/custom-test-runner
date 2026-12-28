import { Typography } from '@mui/material';

export interface GhostExcerptProps {
  text?: string;
}

export function GhostExcerpt({ text = 'GhostExcerpt' }: GhostExcerptProps) {
  return <Typography>{text}</Typography>;
}
