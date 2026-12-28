import { Typography } from '@mui/material';

export interface GhostPrefaceProps {
  text?: string;
}

export function GhostPreface({ text = 'GhostPreface' }: GhostPrefaceProps) {
  return <Typography>{text}</Typography>;
}
