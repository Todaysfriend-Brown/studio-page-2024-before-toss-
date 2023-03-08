// import { useEffect, useState } from 'react';
// import { useNavigate} from 'react-router-dom';
// import { useParams} from 'react-router-dom';
// import { dbService } from '../../firebase';
// import {collection, where, getDocs, query, updateDoc, doc} from "firebase/firestore"
// import NavbarWhite from '../structure/NavbarWhite';
// import styles from './WriteReservation.module.css';

// function EditReservation( {userObj} ) {

// 	const{reservationId} = useParams();

// 	const navigate = useNavigate();
// 	const [posts, setPosts] = useState([]);
	
// 	const [ newName, setNewName] = useState("");
// 	const [ newDate, setNewDate] = useState("");
// 	const [ newTime, setNewTime] = useState("");
// 	const [ newCount, setNewCount] = useState(posts.count);
// 	const [ newPhonenumber, setNewPhonenumber] = useState(posts.phoneNumuber);
// 	const [ newPost, setNewPost] = useState("");

// 	const getPosts = async() =>{
// 		const q = query(collection(dbService, 'posts'), where("creatorId", '==', userObj.uid));
// 		const dbposts = await getDocs(q);

// 		dbposts.forEach(document => {
// 				const postObject = {
// 					...document.data(),
// 					id: document.id,
// 				};		
				
// 				if ( userObj.uid === postObject.creatorId && reservationId === document.id) {
// 					setPosts(postObject);
// 				} else {}								
// 				console.log(postObject);
// 			}
// 		);
// 	};

// 	useEffect(()=>{
// 		getPosts();		
// 	// eslint-disable-next-line react-hooks/exhaustive-deps
// 	}, []);

// 	const onSubmit = async (event) => {
// 		event.preventDefault();	
// 		console.log(posts);
// 		await updateDoc(doc(dbService, 'posts', posts.id), {
// 			name : newName,			
// 			post : newPost,
// 			// date : newDate,
// 			// time : newTime,
// 			// count : newCount,
// 			// phoneNumuber : newPhonenumber
// 		})	
//     console.log(posts);
// 		navigate('/reservation');
// 	}

// 	const onChange = (e) => {
// 		const {id , value} = e.target;
		
// 		if(id === "name"){
// 				setNewName(value);
// 		}
// 		if(id === "date"){
// 			setNewDate(value);
// 		}
// 		if(id === "time"){
// 			setNewTime(value);
// 		}
// 		if(id === "count"){
// 			setNewCount(value);
// 		}
// 		if(id === "phonenumber"){
// 			setNewPhonenumber(value);
// 		}
// 		if(id === "post"){
// 			setNewPost(value);
// 		}
			
// 	};

// 	const item = (
// 		<>
// 			<form onSubmit={onSubmit}>
// 						<div> 제목
// 							<input type="text" id='title' defaultValue="예약합니다" ></input>
// 						</div>
						
// 						<div> 업체명(이름)
// 							<input onChange = {(e) => onChange(e)} type="text" id="name" defaultValue={newName}></input>
// 						</div>		

// 						<div> 예약내용
// 						<textarea type="text" onChange = {(e) => onChange(e)} id="post" defaultValue={newPost}></textarea>
// 						</div>

// 						<input type='submit'></input>

// 			</form>
// 		</>
// 	)
	
// 	return (
// 		<>
// 			<NavbarWhite />

// 			<div className={styles.container}>
// 				<div className={styles.page_title_part}>
// 					<div className={styles.page_title}>
// 						<h3>RESERVATION</h3>						
// 					</div>
// 					<div className={styles.page_descript}>
// 						<p>아래 예약신청 버튼을 통해 원하는 예약날짜와 시간을 적어주세요</p>
// 					</div>
// 				</div>		
			
// 				<div className={styles.form_wrap}>

// 					{item}

// 				</div>
// 				<button onClick={() => navigate(-1)}>취소</button>
// 			</div>
// 		</>
// 	);

// };

// export default EditReservation;