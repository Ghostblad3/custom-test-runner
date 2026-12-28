import { Chip } from '@mui/material';
import { Heavy0419 } from '../barrel-components';

export interface InlineFilterChipProps {
  label?: string;
  onDelete?: () => void;
}

export function InlineFilterChip({ label = 'InlineFilterChip', onDelete }: InlineFilterChipProps) {
  return (
    <>
      <Heavy0419 />
      {(
    <Chip
      label={label}
      onDelete={() => onDelete?.()}
      deleteIcon={<span role="button" aria-label={'remove ' + label}>×</span>}
    />
  )}
    </>
  );
}
