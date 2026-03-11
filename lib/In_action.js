"use server"

import { revalidatePath } from "next/cache";
import pool from "./db";
import { redirect } from "next/navigation";
import { verifySession } from "./session";

export async function insertIn(formData) {
        const session = await verifySession();

    const proCode = formData.get("proCode");
    const count = formData.get("count");
    const inCode = formData.get("inCode");
    const userNum = session.userId;

     try{
        await pool.query(
            "INSERT INTO INCOMING(COUNT, USER_NUM, PRO_NUM, IN_CODE) VALUES (?, ?, ?, ?);"
            ,[count, userNum , proCode, inCode]
        );

        revalidatePath("/User/Incoming");        
        }
        catch(error){
            console.error("수정 오류:", error);
            return { message: "데이터베이스 수정 실패" };
        }

    redirect("/User/Incoming");
    
}