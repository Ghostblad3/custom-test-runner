import { Typography } from '@mui/material';

export interface InlineCaptionProps {
  text?: string;
}

export function InlineCaption({ text = 'InlineCaption' }: InlineCaptionProps) {
  return <Typography>{text}</Typography>;
}
