import { useEffect } from 'react'
import styles from './infoChartCardPulse.module.css'
import { chartPulseInfoCard } from './chartPulseInfoCard'
import { useAppSelector } from '@/app/store/hooks'
import { selectSelectedRadars } from '@/widgets/radarsTable'

export function InfoChartCardPulse() {
	console.log('Render_ChartInfoPulseCard')

	const changeSelectedRadar = useAppSelector(selectSelectedRadars)

	useEffect(() => {
		const container = document.getElementById('chartPulseInfoCard') as HTMLDivElement | null
		if (container) {
			chartPulseInfoCard.createInfoPulseChart(
				'chartPulseInfoCard_timeChart',
				'chartPulseInfoCard_spectrumChart',
				'chartPulseInfoCard_intervalChart',
			)
		} else {
			console.error('Container not found')
		}
		return () => chartPulseInfoCard.deleteInfoPulseChart()
	}, [])

	useEffect(() => {
		chartPulseInfoCard.cleanInfoPulseChart()
	}, [changeSelectedRadar])

	return (
		<div className={styles.chartPulseInfoCard} id={'chartPulseInfoCard'}>
			<div className={styles.chartPulseInfoCard__timeChart} id={'chartPulseInfoCard_timeChart'} />
			<div
				className={styles.chartPulseInfoCard__spectrumChart}
				id={'chartPulseInfoCard_spectrumChart'}
			/>
			<div
				className={styles.chartPulseInfoCard__intervalChart}
				id={'chartPulseInfoCard_intervalChart'}
			/>
		</div>
	)
}
