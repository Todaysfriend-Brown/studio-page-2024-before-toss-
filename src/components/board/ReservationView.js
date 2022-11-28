import { useEffect, useState } from 'react';
import { dbService } from '../../firebase';
import NavbarWhite from '../structure/NavbarWhite';
import styles from './ReservationView.module.css';
import { useParams, useNavigate } from 'react-router-dom';
import {collection, getDocs, query, where, doc, deleteDoc} from "firebase/firestore"

function GetData(reservationId, userObj) {
  const navigate = useNavigate();
	const [posts, setPosts] = useState([]);
	const [permit, setPermit] = useState(false);

	const getPosts = async() =>{

		const q = query(collection(dbService, 'posts'), where("creatorId", "==", userObj.uid));

		const dbposts = await getDocs(q);
		dbposts.forEach(document => {
				const postObject = {
					...document.data(),
					id: document.id,					
				};								
				console.log(document.data());
				if ( userObj.uid === postObject.creatorId && reservationId === document.id) {
						setPosts(postObject);
						setPermit(true);						
				} else {
					
				}
			}
		);
	};

	const onDeleteClick = async () => {
		const ok = window.confirm("게시물을 삭제해도 괜찮으십니까?");
		if(ok) {
			await deleteDoc(doc(dbService, "posts", reservationId));
		}
		navigate('/reservation');
	};

	useEffect(()=>{
		getPosts();		
	// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);	

	const item = (
	 
	<>
		{permit ? 
			<div>
				<h2 align="center">게시글 상세정보</h2>
				<div className="voc-view-wrapper">
						<div className="voc-view-row">
								<label>게시글 번호</label>
								<label>{ posts.id }</label>
						</div>
						<div className="voc-view-row">
								<label>제목</label>
								<label>{ posts.name }</label>
						</div>
						<div className="voc-view-row">
								<label>작성일</label>
								<label>{ posts.createdAt }</label>
						</div>
						<div className="voc-view-row">
								<label>내용</label>
								<div>
										{
										posts.post
										}
								</div>
						</div>
				</div>
				<button onClick={()=>{navigate(`/reservation/${reservationId}/edit`)}}>수정</button>
				<button onClick={onDeleteClick}>삭제</button>
				<button onClick={() => navigate(-1)}>뒤로가기</button>
			</div>
		:
			<div>
				<h2> 비밀글입니다</h2>
				<button onClick={() => navigate(-1)}>뒤로가기</button>
			</div>
		}
		
	</>
	
	)
	return item;
}

function ReservationView( {userObj} ) {
	const{reservationId} = useParams();
	const item = GetData(reservationId, userObj);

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
									
				<div>					
						{item}
				</div> 
		
			</div>
		</>
	);

}


export default ReservationView;