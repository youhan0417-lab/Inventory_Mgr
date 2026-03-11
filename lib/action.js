"use server";

import { redirect } from "next/navigation";
import pool from "./db";
import { createSesstion } from "./session";

export async function login(prevState, formData){
    const id = formData.get('ID');      //userId값
    const password = formData.get('PASSWORD');

    const [rows] = await pool.query(
        "SELECT * FROM USERS WHERE USER_ID = ?", [id]
    );
    
    const existingUser = rows[0];

    if(!existingUser){
        return{
            error:{
                id:"존재하지 않는 아이디 입니다."
            }
        }
    }

    const isPasswordValid = (password === existingUser.USER_PASSWORD); //등호 3개 형변환방지 값,타입비교

    if (!isPasswordValid) {
        return {
            error: {
                password: "비밀번호가 일치하지 않습니다."
            }
        };
    }

    //console.log(existingUser.USER_NUM, existingUser.USER_CODE); //세션에 담은 정보 확인

    await createSesstion(existingUser.USER_NUM, existingUser.USER_CODE);

    redirect('/User');
}

