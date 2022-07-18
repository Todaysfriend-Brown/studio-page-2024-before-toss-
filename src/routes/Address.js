import MobileNaverAPIMap from '../components/MobileNaverMapApi';
import NavbarWhite from '../components/NavbarWhite';
import NaverAPIMap from '../components/NaverMapApi';
import styles from './Address.module.css';

function Address() {

	return (
		<>
			<NavbarWhite />
			<div className={styles.container}>
				<div className={styles.address_title_part}>
					<div className={styles.address_title}>
						<h3>ADDRESS</h3>						
					</div>
					<div className={styles.address_descript}>
						<p>서울시 관악구 낙성대역4길 3 (4층)</p>
						<p><b>(낙성대역 4번 출구 도보 5분)</b></p>
					</div>
				</div>

				<div className={styles.map_wrapper}>
           <NaverAPIMap></NaverAPIMap>
        </div>
				<div className={styles.m_map_wrapper}>
					 <MobileNaverAPIMap></MobileNaverAPIMap>
				</div>

				<div className={styles.parking_part}>
					<p>주차 : 건물 옆 경사면 주차장 or 건물 뒤 주차장 </p>
					<p>(최대 2대 가능. 주차 2대 이상일 경우 요청사항에 남겨주세요)</p>
				
				</div>
							
			</div>
		</>
	)
}

export default Address;