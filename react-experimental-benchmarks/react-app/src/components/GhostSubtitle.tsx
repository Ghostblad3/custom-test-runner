import { Typography } from '@mui/material';

export interface GhostSubtitleProps {
  text?: string;
}

export function GhostSubtitle({ text = 'GhostSubtitle' }: GhostSubtitleProps) {
  return <Typography>{text}</Typography>;
}
