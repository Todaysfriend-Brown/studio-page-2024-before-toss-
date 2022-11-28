import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { dbService } from '../../firebase';
import {collection, addDoc} from "firebase/firestore"
import NavbarWhite from '../structure/NavbarWhite';
import styles from './WriteReservation.module.css';
import moment from 'moment';


function WriteReservation( {userObj} ) {

	const navigate = useNavigate();

	const [ title, setTitle] = useState("");
	const [ date, setDate] = useState("");
	const [ time, setTime] = useState("");
	const [ name, setName] = useState("");
	const [ count, setCount] = useState("");
	const [ phoneNumuber, setPhoneNumber] = useState("");
	const [ post, setPost] = useState("");

	const onSubmit = async (event) => {
		event.preventDefault();	
		await addDoc(collection(dbService, "posts"), {
			title,
      date,
			time,
			name,
			count,
			phoneNumuber,
			post,
      createdAt: moment().format('YYYY-MM-DD'),
			creatorId: userObj.uid
		})	
    
		navigate('/reservation');
	}
	
	const onChange = (e) => {
		const {id , value} = e.target;
		if(id === "title"){			
			setTitle("예약합니다");
		}
		if(id === "date"){
			setDate(value);
		}
		if(id === "time"){
			setTime(value);
		}
		if(id === "name"){
				setName(value);
		}
		if(id === "count"){
				setCount(value);
		}
		if(id === "phone-number"){
				setPhoneNumber(value);
		}
		if(id === "post"){
			setPost(value);
	}
			;
	}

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
			
				<div className={styles.form_wrap}>
					<form onSubmit={onSubmit}>
						<div> 제목
							<input type="text" id='title' defaultValue="예약합니다" ></input>
						</div>
						
						<div> 예약날짜
							<input type="date" id="date" onChange = {(e) => onChange(e)} required placeholder='ex. 2022/10/11' defaultValue={date}></input>
						</div>

						<div> 예약시간
							<input type="text" id="time" onChange = {(e) => onChange(e)} required placeholder='ex. 17~21' defaultValue={time}></input>
						</div>

						<div> 업체명(이름)
							<input onChange = {(e) => onChange(e)} type="text" id="name" required defaultValue={name}></input>
						</div>						

						<div> 인원
							<input onChange = {(e) => onChange(e)} type="number" placeholder='ex. 6명' required id="count" defaultValue={count}></input>
						</div>

						<div> 전화번호
							<input type="tel" onChange = {(e) => onChange(e)} id="phone-number" required defaultValue={phoneNumuber}></input>
						</div>

						<div> 예약내용
						{/* <input type="text" placeholder='업체명(이름):<br>인원:' onChange = {(e) => onChange(e)} id="post" defaultValue={post}></input> */}
						<textarea type="text" placeholder='원하시는 내용을 적어주세요. &#13;&#10; 입금 확인이되면 예약이 확정됩니다' onChange = {(e) => onChange(e)} id="post" defaultValue={post}></textarea>
						</div>

						<input type='submit'></input>

					</form>

				</div>
			</div>
		</>
	);

}

export default WriteReservation;