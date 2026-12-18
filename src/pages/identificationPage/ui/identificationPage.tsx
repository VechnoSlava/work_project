import styles from './identificationPage.module.css'
import type { FC } from 'react'
import { useAppSelector } from '@/app/store/hooks'
import { SplitFrame } from '@/entities/splitFrame'
import { RadarsTable } from '@/widgets/radarsTable'
import { PulsesGridTable } from '@/widgets/pulsesGridTable'
import { InfoChartRadarPulse } from '@/widgets/infoChartRadarPulse'
import { CardsShipsTable } from '@/widgets/cardsShipsTable'
import { InfoChartCardPulse } from '@/widgets/infoChartCardPulse'
import { selectModeSecondWindow } from '@/widgets/header/model/controlModesSlice'

export const IdentificationPage: FC = () => {
	const secondWindowOpened = useAppSelector(selectModeSecondWindow)

	return (
		<div className={styles.container}>
			<SplitFrame frameDirection="vertical" key={secondWindowOpened ? 1 : 0}>
				<SplitFrame frameDirection="horizontal">
					{secondWindowOpened ? null : <RadarsTable />}
					<CardsShipsTable />
				</SplitFrame>
				<SplitFrame frameDirection="horizontal">
					<SplitFrame frameDirection="horizontal">
						<PulsesGridTable />
						<InfoChartRadarPulse />
					</SplitFrame>
					<SplitFrame frameDirection="horizontal">
						<InfoChartCardPulse />
						<PulsesGridTable />
					</SplitFrame>
				</SplitFrame>
			</SplitFrame>
		</div>
	)
}
