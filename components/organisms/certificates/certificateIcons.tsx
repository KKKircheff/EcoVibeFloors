import type { ReactNode } from 'react';
import { TbDroplet, TbFileCertificate, TbPuzzle, TbShieldCheck, TbStack2, TbWind } from 'react-icons/tb';
import { TreeIcon } from '@/components/atoms/icons/TreeIcon';
import { WaterResistantIcon } from '@/components/atoms/icons/WaterResistantIcon';
import { ScratchIcon } from '@/components/atoms/icons/ScratchIcon';
import { LINE_ICON_SIZE, TABLER_STROKE } from '@/lib/styles/iconStroke';

// Our own neutral icons on purpose: official FSC / PEFC / Blue Angel logos need a licence.
// One place for the icon of each id: swap an entry here when official Ter Hürne icons are allowed.
// Every entry is a thin line icon with the shared stroke rule (lib/styles/iconStroke.ts): no filled icons.
const CERTIFICATE_ICONS: Record<string, (size: number) => ReactNode> = {
    'voc-a-plus': (s) => <TbWind size={s} strokeWidth={TABLER_STROKE} />,
    pefc: (s) => <TreeIcon size={s} />,
    fsc: (s) => <TreeIcon size={s} />,
    epd: (s) => <TbFileCertificate size={s} strokeWidth={TABLER_STROKE} />,
    'blue-angel': (s) => <TbShieldCheck size={s} strokeWidth={TABLER_STROKE} />,
    'nature-protec-evo': (s) => <ScratchIcon size={s} />,
    'multisense-protec': (s) => <ScratchIcon size={s} />,
    'corundum-surface': (s) => <ScratchIcon size={s} />,
    'nature-protec-olio': (s) => <TbDroplet size={s} strokeWidth={TABLER_STROKE} />,
    clickiteasy: (s) => <TbPuzzle size={s} strokeWidth={TABLER_STROKE} />,
    'clickiteasy-pro': (s) => <TbPuzzle size={s} strokeWidth={TABLER_STROKE} />,
    'clickiteasy-hb': (s) => <TbPuzzle size={s} strokeWidth={TABLER_STROKE} />,
    lockiteasy: (s) => <TbPuzzle size={s} strokeWidth={TABLER_STROKE} />,
    'smartconnect-pro-aqua': (s) => <WaterResistantIcon size={s} />,
    'aqua-seal': (s) => <WaterResistantIcon size={s} />,
    talcusan: (s) => <TbStack2 size={s} strokeWidth={TABLER_STROKE} />,
    'wood-powder': (s) => <TbStack2 size={s} strokeWidth={TABLER_STROKE} />,
};

/** Unknown id → neutral shield, so a new id never breaks the page. */
export function certificateIcon(id: string, size: number = LINE_ICON_SIZE): ReactNode {
    return (CERTIFICATE_ICONS[id] ?? ((s: number) => <TbShieldCheck size={s} strokeWidth={TABLER_STROKE} />))(size);
}

// Icons of the group tiles on /certificates (one per group, same line rule).
const GROUP_ICONS: Record<string, (size: number) => ReactNode> = {
    air: (s) => <TbWind size={s} strokeWidth={TABLER_STROKE} />,
    wood: (s) => <TreeIcon size={s} />,
    data: (s) => <TbFileCertificate size={s} strokeWidth={TABLER_STROKE} />,
    surface: (s) => <ScratchIcon size={s} />,
    joints: (s) => <TbPuzzle size={s} strokeWidth={TABLER_STROKE} />,
    core: (s) => <TbStack2 size={s} strokeWidth={TABLER_STROKE} />,
};

export function certificateGroupIcon(group: string, size: number = LINE_ICON_SIZE): ReactNode {
    return (GROUP_ICONS[group] ?? GROUP_ICONS.air)(size);
}
