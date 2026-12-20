import 'server-only'
import { ImageTextGrid } from '@/components/organisms/grids/ImageTextGrid'
import { Stack } from '@mui/material'
import { getTranslations } from 'next-intl/server'
import React from 'react'

const HomecardsSection = async () => {
    const t = await getTranslations('home.cards')

    const cardsConfig = [
        {
            title: t('hybridWood.title'),
            text: t('hybridWood.text'),
            images: ['hw-2.jpg', 'hw-1.jpg', 'hw-3.jpg'] as [string, string, string],
            button1: { text: t('hybridWood.learnMore'), route: "/hybrid-wood/what-is-hybrid-wood" },
            button2: { text: t('hybridWood.viewCollection'), route: "/hybrid-wood" },
            mirror: true
        },
        {
            title: t('premiumOak.title'),
            text: t('premiumOak.text'),
            images: ['no-small1.jpg', 'no-small2.jpg', 'no-large.jpg'] as [string, string, string],
            button1: { text: t('premiumOak.learnMore'), route: "/parquet/what-is-oak-flooring" },
            button2: { text: t('premiumOak.viewCollection'), route: "/parquet" },
            mirror: true
        },
        // {
        //     title: t('premiumOakCustom.title'),
        //     text: t('premiumOakCustom.text'),
        //     images: ['premium-large.jpg', 'premium-small2.jpg', 'premium-small1.jpg'] as [string, string, string],
        //     button1: { text: t('premiumOakCustom.learnMore'), route: "/collections/custom-oak/info" },
        //     button2: { text: t('premiumOakCustom.viewCollection'), route: "/custom-oak" },
        //     mirror: false
        // },
        {
            title: t('clickVinyl.title'),
            text: t('clickVinyl.text'),
            images: ['vn-large.jpg', 'vn-small2.jpg', 'vn-small1.jpg'] as [string, string, string],
            button1: { text: t('clickVinyl.learnMore'), route: "/click-vinyl/what-is-click-vinyl" },
            button2: { text: t('clickVinyl.viewCollection'), route: "/click-vinyl" },
            mirror: true
        },
        {
            title: t('glueDownVinyl.title'),
            text: t('glueDownVinyl.text'),
            images: ['vn-small1.jpg', 'vn-large.jpg', 'vn-small2.jpg'] as [string, string, string],
            button1: { text: t('glueDownVinyl.learnMore'), route: "/glue-down-vinyl/what-is-glue-down-vinyl" },
            button2: { text: t('glueDownVinyl.viewCollection'), route: "/glue-down-vinyl" },
            mirror: false
        }
    ];

    return (
        <Stack spacing={{ xs: 6, md: 18 }}>
            {cardsConfig.map((card, index) => (
                <ImageTextGrid
                    key={index}
                    title={card.title}
                    text={card.text}
                    images={card.images}
                    button1={card.button1}
                    button2={card.button2}
                    mirror={card.mirror}
                />
            ))}
        </Stack>
    )
}

export default HomecardsSection