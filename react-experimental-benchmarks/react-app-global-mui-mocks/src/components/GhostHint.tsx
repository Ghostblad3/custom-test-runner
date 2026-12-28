import { Typography } from '@mui/material';

export interface GhostHintProps {
  text?: string;
}

export function GhostHint({ text = 'GhostHint' }: GhostHintProps) {
  return <Typography>{text}</Typography>;
}
