import type { ReactNode } from 'react';
import { GoShieldCheck } from 'react-icons/go';
import { SlLayers } from 'react-icons/sl';
import { TbHours24 } from 'react-icons/tb';
import { TreeIcon } from '@/components/atoms/icons/TreeIcon';
import { WaterResistantIcon } from '@/components/atoms/icons/WaterResistantIcon';
import { ScratchIcon } from '@/components/atoms/icons/ScratchIcon';
import { HeatingIcon } from '@/components/atoms/icons/HeatingIcon';

// Copy lives in messages and only names an icon by key, so the writer never touches code.
// Sizes match the Hywood feature cards.
const CATEGORY_ICONS: Record<string, ReactNode> = {
    layers: <SlLayers size={52} />,
    water: <WaterResistantIcon size={56} />,
    water24: <TbHours24 size={56} />,
    scratch: <ScratchIcon size={68} />,
    heating: <HeatingIcon size={50} />,
    eco: <TreeIcon size={56} />,
    warranty: <GoShieldCheck size={52} />,
};

/** Unknown key → neutral shield, so a typo in copy never breaks the page. */
export function categoryIcon(key: string): ReactNode {
    return CATEGORY_ICONS[key] ?? <GoShieldCheck size={52} />;
}
