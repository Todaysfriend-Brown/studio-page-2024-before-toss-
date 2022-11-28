import NavbarWhite from '../components/structure/NavbarWhite';
import styles from './Schedule.module.css';
import clsx from 'clsx';
import Calendar from '../components/Calendar';

function Schedule() {

	

	return (
		<>
			<NavbarWhite />			
			<div className={styles.container}>
				<div className={styles.reserve_title_part}>
					<div className={styles.reserve_title}>
						<h3>SCHEDULE</h3>						
					</div>
					<div className={styles.reserve_descript}>
						<p>아래 네이버 예약을 통해 스케줄 확인 후 예약을 진행해 주세요</p>
						<p><span className={styles.orange}>ORG</span> 은 확정된 예약 시간이 표시됩니다</p>
					</div>
				</div>

				<div className={styles.reserve_calendar_part}>			
					<Calendar />							
				</div>

				<div className={styles.reserve_button_part}>
					<a href="https://booking.naver.com/booking/10/bizes/317191" target="_blank" rel="noopener noreferrer" className={clsx(styles.hall_reservation_btn, styles.reserve_total_btn)}>
						<img src="img/naver-icon.png" alt='naver-icon' />
						<p>예약하기</p>
					</a>

					{/* <a href="https://booking.naver.com/booking/10/bizes/317191/items/4193204" target="_blank" rel="noopener noreferrer" className={clsx(styles.room_reservation_btn, styles.reserve_room_btn)}>
						<img src="img/naver-icon.png" alt='naver-icon' />
						<p>스튜디오룸 예약</p>
					</a> */}
				</div>

				<div className={styles.reserve_detail_part}>
					<p>견적서 및 세금계산서 발행 필요 시, <span className={styles.line_change}><b>아래 이메일</b>로 예약 사항을 남겨주세요.</span> <br /> <b>( 일자, 시작/종료시간, 인원, 옵션, 이름, 연락처 )</b></p>	
					<p>E-mail : gmldls420@naver.com</p>
					<p>계좌번호 : 국민 206001 04 177882 트라이그라운드 스튜디오</p>
				</div>

							
			</div>
		</>
	)
}

export default Schedule;