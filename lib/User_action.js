"use server"

import { revalidatePath } from "next/cache";
import pool from "./db";
import { redirect } from "next/navigation";

export async function insertUser(formData) {
    const name = formData.get("name");
    const id = formData.get("id");
    const password = formData.get("password");
    const userCode = formData.get("userCode");

     try{
        await pool.query(
            "INSERT INTO USERS(NAME, USER_ID, USER_PASSWORD, USER_CODE) VALUES (?, ?, ?, ?);"
            ,[name, id, password, userCode]
        );

        revalidatePath("/Admin/UserMgr");        
        }
        catch(error){
            console.error("수정 오류:", error);
            return { message: "데이터베이스 수정 실패" };
        }

    redirect("/Admin/UserMgr");
    
}

export async function updateUser(formData) {
    const userNum = formData.get("userNum");
    const userName = formData.get("userName");
    const userId = formData.get("userId");
    const password = formData.get("password");
    const userCode = formData.get("userCode");

    try {
        await pool.query(
            "UPDATE USERS SET NAME=?, USER_ID=?, USER_PASSWORD=?, USER_CODE=? WHERE USER_NUM=?",
            [userName, userId, password, userCode, userNum]
        );
        revalidatePath("/Admin/UserMgr");
    } catch (error) {
        console.error("사용자 수정 오류:", error);
        return { message: "수정 실패" };
    }

    redirect("/Admin/UserMgr");
    
}

export async function deleteUser(formData) {
    const userNum = formData.get("userNum");

    try {
        await pool.query(
            "UPDATE USERS SET STATE = 'leaver' WHERE USER_NUM = ?",
            [userNum]
        );
        
        // 목록 페이지 캐시 갱신
        revalidatePath("/Admin/UserMgr");
    } catch (error) {
        console.error("사용자 삭제(퇴사) 처리 오류:", error);
        return { message: "삭제 처리 실패" };
    }

    // 처리가 끝나면 목록으로 이동
    redirect("/Admin/UserMgr");
}