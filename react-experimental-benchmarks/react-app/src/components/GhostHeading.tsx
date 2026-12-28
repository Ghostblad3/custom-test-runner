import { Typography } from '@mui/material';

export interface GhostHeadingProps {
  text?: string;
}

export function GhostHeading({ text = 'GhostHeading' }: GhostHeadingProps) {
  return <Typography>{text}</Typography>;
}
