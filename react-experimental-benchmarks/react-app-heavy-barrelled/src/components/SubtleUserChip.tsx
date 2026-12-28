import { Chip } from '@mui/material';
import { Heavy0254 } from '../barrel-components';

export interface SubtleUserChipProps {
  label?: string;
  onDelete?: () => void;
}

export function SubtleUserChip({ label = 'SubtleUserChip', onDelete }: SubtleUserChipProps) {
  return (
    <>
      <Heavy0254 />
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
