import { Chip } from '@mui/material';
import { Heavy0979 } from '../barrel-components';

export interface InlineTagChipProps {
  label?: string;
  onDelete?: () => void;
}

export function InlineTagChip({ label = 'InlineTagChip', onDelete }: InlineTagChipProps) {
  return (
    <>
      <Heavy0979 />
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
