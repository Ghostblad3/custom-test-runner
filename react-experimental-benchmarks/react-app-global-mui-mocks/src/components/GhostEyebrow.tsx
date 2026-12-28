import { Typography } from '@mui/material';

export interface GhostEyebrowProps {
  text?: string;
}

export function GhostEyebrow({ text = 'GhostEyebrow' }: GhostEyebrowProps) {
  return <Typography>{text}</Typography>;
}
