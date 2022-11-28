import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import CommonTable from '../components/board/CommonTable';
import CommonTableColumn from '../components/board/CommonTableColumn';
import CommonTableRow from '../components/board/CommonTableRow';
import NavbarWhite from '../components/structure/NavbarWhite';
import { dbService } from '../firebase';
import styles from './Reservation.module.css';
import {collection, getDocs, orderBy, query} from "firebase/firestore"



function BoardData( ) {
  const [posts, setPosts] = useState([]);

	const getPosts = async()=> {

		const q = query(collection(dbService, 'posts'), orderBy('createdAt', 'asc'));

		const dbposts = await getDocs(q);
		
		dbposts.forEach((document) => {
				const postObject = {
					...document.data(),
					id : document.id
				};
				setPosts((prev)=>[postObject, ...prev])		
		});
	}

	useEffect(()=>{
		getPosts();
	}, []);

	const item = (Object.values(posts)).map((item)=>(

		<CommonTableRow key={item.id} >
		
			<CommonTableColumn>{item.id}</CommonTableColumn>
			<Link to={`/reservation/${item.id}`}>
				<CommonTableColumn>예약합니다</CommonTableColumn>
			</Link>
			<CommonTableColumn>{item.createdAt}</CommonTableColumn>
			<CommonTableColumn>{item.name}</CommonTableColumn>			
		
	</CommonTableRow>
	));

	return item;
}


function Reservation( {userObj} ) {

	const item = BoardData(userObj);	

	console.log(userObj);

	return (
		<>
		<NavbarWhite />

		<div className={styles.container}>
				<div className={styles.page_title_part}>
					<div className={styles.page_title}>
						<h3>RESERVATION</h3>						
					</div>
					<div className={styles.page_descript}>
						<p>아래 예약신청 버튼을 통해 원하는 예약날짜와 시간을 적어주세요</p>
					</div>
				</div>

				<div className='board_wrap'>
					{ userObj ? `${userObj.email} 로 로그인되셨습니다` : "" }
					<CommonTable headersName={['글번호', '제목', '등록일', '작성자']}>
						{item}
					</CommonTable>
				</div>

				<div className={styles.write_button}>
					<a href="/reservation/write" >예약신청</a>
				</div>
				
    </div>

		</>
	);
}

export default Reservation;