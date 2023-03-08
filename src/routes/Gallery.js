import NavbarWhite from '../components/structure/NavbarWhite';
import styles from './Gallery.module.css';
import clsx from 'clsx';
import {useState} from 'react';



function Gallery() {

	return (
		<>
			<NavbarWhite />
			<div className={styles.container}>
			<div className={styles.page_title_part}>
					<div className={styles.page_title}>
						<h3>GALLERY</h3>						
					</div>

					{/* <div className={styles.page_descript}>
						<p>아래 [예약신청] 버튼을 통해 원하는 예약날짜와 시간을 신청해 주세요</p>
					</div> */}
				</div>

				<div className={styles.gallery_part}>
					<div className={styles.gallery_detail_part}>
						<div className={styles.gallery_img}>													
							<div className={styles.images}></div>							
							<div className={styles.images}></div>
							<div className={styles.images}></div>
							<div className={styles.images}></div>
						</div>
					</div>

					<div className={styles.gallery_detail_part}>
						<div className={styles.gallery_img}>
							<div className={styles.images}></div>
							<div className={styles.images}></div>
							<div className={styles.images}></div>
							<div className={styles.images}></div>
						</div>
					</div>

				</div>

				<div className={styles.reserve_button_part}>
					<a href="/schedule" className={clsx(styles.hall_reservation_btn, styles.total_total_btn)}>
						{/* <img src="img/naver-icon.png" alt='naver-icon' /> */}
						<p>예약하기</p>
					</a>
				</div>

			</div>
		
		</>
	)
};

export default Gallery;