import styles from './buttonTestMessage.module.css'
import { TbMessage } from 'react-icons/tb'
import { useAppDispatch } from '@/app/store/hooks'
import { ButtonMenuHead } from '@/shared/buttons'
import { updateRadarsList } from '@/widgets/radarsTable/model/radarsTableSlice'
import { updateTads } from '@/widgets/pulsesGridTable'
import { spectrumPanoramaChart } from '@/widgets/spectrumPanorama'
import dataPanorama from '@/shared/dataTest/message id=0.json'
import dataRadarsTable from '@/shared/dataTest/message id=1.json'
import dataPulses from '@/shared/dataTest/message id=2.json'
import dataSelectedRadars from '@/shared/dataTest/message id=102 (click_radars).json'
import dataSelectedPulse from '@/shared/dataTest/message id=3.json'
import { addSelectedRadars } from '@/widgets/radarsTable'
import { infoPulseChart } from '@/widgets/infoChartRadarPulse'
import { chartPulseInfoCard } from '@/widgets/infoChartCardPulse'

export const ButtonTestMessage = () => {
	const dispatch = useAppDispatch()

	const handleTestMessage = () => {
		spectrumPanoramaChart.updateData(dataPanorama)
		dispatch(updateRadarsList(dataRadarsTable))
		dispatch(addSelectedRadars(dataSelectedRadars))
		dispatch(updateTads(dataPulses))
		infoPulseChart.updateDataInfoPulseChart(dataSelectedPulse)
		chartPulseInfoCard.updateDataInfoPulseChart(dataSelectedPulse)
	}

	return (
		<>
			<div className={styles.buttonContainer}>
				<ButtonMenuHead value="check" title="Тестовое сообщение" onClick={handleTestMessage}>
					<TbMessage size="100%" />
				</ButtonMenuHead>
			</div>
		</>
	)
}
