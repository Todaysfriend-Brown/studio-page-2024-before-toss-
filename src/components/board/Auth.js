import React, { useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
	signInWithPopup,
	GoogleAuthProvider,
	getAuth
} from "firebase/auth";
import NavbarWhite from "../structure/NavbarWhite";
import styles from './Auth.module.css';
import { authService } from "../../firebase";

const Auth = () => {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
  const [newAccount, setNewAccount] = useState(true);
	const [error, setError] = useState("");

  const onChange = (event) => {
		const {target : {name, value}} = event;
		if (name === "email") {
			setEmail(value);
		} else if (name === "password") {
			setPassword(value);
		}
	}

	const onSocialClick = async (event) => {
		const {target : {name}} = event;
		let provider;
		if (name === "google") {
			provider = new GoogleAuthProvider();
		}
		const auth = getAuth();
		const data = await signInWithPopup(auth, provider);
		console.log(data);
	}

	const onSubmit = async (event) => {
		
		
		event.preventDefault();
		// try {
		// 	let data;
		// 	const auth = getAuth();
		// 	if(newAccount) {
		// 		data = await createUserWithEmailAndPassword(
		// 			auth,
		// 			email,
		// 			password
		// 		);
		// 	} else {				
		// 		data = await signInWithEmailAndPassword(auth, email, password);
		// 	}
		// 	console.log(data);
			
		// } catch(error) {
		// 	setError(error.message);
		// }
		try {
      let data;
			const auth = getAuth();
			console.log(newAccount);
      if (newAccount) {
        data = await createUserWithEmailAndPassword(
          auth,
					email,
          password
        );
				console.log(newAccount);
      } else {
        data = await signInWithEmailAndPassword(
					auth, 
					email, 
					password
				);
				console.log(newAccount);
      }
      console.log(data);
    } catch (error) {
      setError(error.message);
    }		
  
	}

	const toggleAccount = () => setNewAccount((prev)=> !prev);

	return (
		<>
			<NavbarWhite />
			<div className={styles.container}>
				<div className={styles.authwrap}>
					<form onSubmit={onSubmit}>
						<input type="text" name="email" placeholder="email" value={email} onChange={onChange} required />
						<input type="password" name="password" placeholder="password" value={password} onChange={onChange} required />
						{error}
						<input type="submit" value={ newAccount ? "회원가입" : "로그인"} />						
					</form>
					<span onClick={toggleAccount} >{newAccount ? "아이디가 있어요" : "처음 가입이예요"}</span>						
					<button name="google" onClick={onSocialClick} >Continue with Google</button>
				</div>
			</div>
		</>
	)
};

export default Auth;