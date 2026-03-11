"use server"

import { revalidatePath } from "next/cache";
import pool from "./db";
import { redirect } from "next/navigation";

export async function insertEvent(formData) {
    const eventType = formData.get("eventType");
    const start_Date = formData.get("start_Date");
    const end_Date = formData.get("end_Date");
    const proCode = formData.get("proCode");

     try{
        await pool.query(
            "INSERT INTO EVENT(EVENT_TYPE, START_DATE, END_DATE, PRO_NUM) VALUES (?, ?, ?, ?);"
            ,[eventType, start_Date, end_Date, proCode]
        );

        revalidatePath("/Admin/EventMgr");        
        }
        catch(error){
            console.error("수정 오류:", error);
            return { message: "데이터베이스 수정 실패" };
        }

    redirect("/Admin/EventMgr");
    
}