import type { ReactNode } from 'react';
import { TbHours24, TbShieldCheck, TbStack2 } from 'react-icons/tb';
import { TreeIcon } from '@/components/atoms/icons/TreeIcon';
import { WaterResistantIcon } from '@/components/atoms/icons/WaterResistantIcon';
import { ScratchIcon } from '@/components/atoms/icons/ScratchIcon';
import { HeatingIcon } from '@/components/atoms/icons/HeatingIcon';
import { LINE_ICON_SIZE, TABLER_STROKE } from '@/lib/styles/iconStroke';

// Copy lives in messages and only names an icon by key, so the writer never touches code.
// One size and one line weight for all (lib/styles/iconStroke.ts), also used by the Hywood feature cards.
const SIZE = LINE_ICON_SIZE;

const CATEGORY_ICONS: Record<string, ReactNode> = {
    layers: <TbStack2 size={SIZE} strokeWidth={TABLER_STROKE} />,
    water: <WaterResistantIcon size={SIZE} />,
    water24: <TbHours24 size={SIZE} strokeWidth={TABLER_STROKE} />,
    scratch: <ScratchIcon size={SIZE} />,
    heating: <HeatingIcon size={SIZE} />,
    eco: <TreeIcon size={SIZE} />,
    warranty: <TbShieldCheck size={SIZE} strokeWidth={TABLER_STROKE} />,
};

/** Unknown key → neutral shield, so a typo in copy never breaks the page. */
export function categoryIcon(key: string): ReactNode {
    return CATEGORY_ICONS[key] ?? <TbShieldCheck size={SIZE} strokeWidth={TABLER_STROKE} />;
}
