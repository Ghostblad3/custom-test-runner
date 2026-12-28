import { Typography } from '@mui/material';

export interface GhostCaptionProps {
  text?: string;
}

export function GhostCaption({ text = 'GhostCaption' }: GhostCaptionProps) {
  return <Typography>{text}</Typography>;
}
