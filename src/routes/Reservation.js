import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import CommonTable from '../components/board/CommonTable';
import CommonTableColumn from '../components/board/CommonTableColumn';
import CommonTableRow from '../components/board/CommonTableRow';
import NavbarWhite from '../components/structure/NavbarWhite';
import { dbService } from '../firebase';
import styles from './Reservation.module.css';
import {collection, getDocs, orderBy, query} from "firebase/firestore";
import ReactPaginate from 'react-paginate';
import clsx from 'clsx';

function BoardData( ) {
  const [posts, setPosts] = useState([]);
	
	const getPosts = async()=> {

		const q = query(collection(dbService, 'posts'), orderBy('createdAt', 'asc'));

		const dbposts = await getDocs(q);
		
		const newPost = dbposts.docs.map(doc => ({ ...doc.data(), id: doc.id }));

		setPosts(newPost);
	}

	useEffect(()=>{
			getPosts();		
	}, []);

	const item = (Object.values(posts)).map((item, index)=>(
		
		
			<CommonTableRow key={item.id}>

				
					<CommonTableColumn>{index + 1}</CommonTableColumn>
				
					<Link to={`/reservation/${item.id}`}>
						<CommonTableColumn>예약합니다{item.title}</CommonTableColumn>
					</Link>		
				
					<CommonTableColumn>{item.confirm ? "확정" : "대기"}</CommonTableColumn>		

					<CommonTableColumn>{item.createdAt}</CommonTableColumn>		
				
				
					<CommonTableColumn>				
						{item.name.length > 4 
							? (item.name.substr(0,3)+"*")
							: (item.name.substr(0,2)+"*")
						}
					</CommonTableColumn>			
				
			</CommonTableRow>
		
	)).reverse();

	return item;

}

function Reservation( {userObj} ) {

	const navigate = useNavigate();
	
	const item = BoardData(userObj);	
	
	// react-paginate
	const PER_PAGE = 10;
	const [currentPage, setCurrentPage] = useState(0);

	function handlePageClick({ selected: selectedPage }) {
    setCurrentPage(selectedPage);		
  };

	const offset = currentPage * PER_PAGE;

  const currentPageData = item.slice(offset, offset + PER_PAGE)
  
  const pageCount = Math.ceil(item.length / PER_PAGE)


	//react-paginate end

	// Search bar

	const [seacrh , setSearch] = useState("");
	
	const handleSubmit = (e) => {
		e.preventDefault();
		navigate(`/search?name=${seacrh}`);
		setSearch('');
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
						<p>아래 [예약신청] 버튼을 통해 원하는 예약날짜와 시간을 신청해 주세요</p>
					</div>
				</div>
				
				<div className={styles.board_wrap}>					
					
					<CommonTable headersName={['No', '제목', '예약여부', '등록일', '작성자']}>						
					 	{currentPageData}																
					</CommonTable>
				</div>	


				{/* react paginate */}
				<ReactPaginate 
					previousLabel={"〈"}
					nextLabel={"〉"}
					pageCount={pageCount}
					onPageChange={handlePageClick}					
					containerClassName={styles.pagination}
					previousLinkClassName={styles.pagination__link}
					nextLinkClassName={styles.pagination__link}
					disabledClassName={styles.pagination__link__disabled}
					activeClassName={styles.pagination__link__active}
					/>
				{/* react-paginate end */}
				{/* <Stack spacing={2}>
      		<Pagination count={10} />
				</Stack> */}
	
				<div className={styles.search_bar}>
					<form onSubmit={handleSubmit} autoComplete="off">
						<input className={styles.search_writter} onChange={(e) => setSearch(e.target.value)} id="search" type="text" defaultValue={seacrh} required placeholder='업체명(이름)..'></input>
						<input className={styles.search_btn} type="submit" value="검색"></input>
					</form>
				</div>

				<div className={clsx(styles.write_button, styles.reserve_total_btn)}>
					<a href="/reservation/write" >예약신청</a>
				</div>
				
    </div>

		{/* 전환페이지 설정 script */}
		<script type="text/javascript" src="//wcs.naver.net/wcslog.js"></script> 
		<script type="text/javascript"> 
			var _nasa={};
			if(window.wcs) _nasa["cnv"] = wcs.cnv("1","10"); 
		</script> 


		</>
	);
}

export default Reservation;