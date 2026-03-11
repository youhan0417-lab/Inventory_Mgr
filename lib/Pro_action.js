"use server"

import { revalidatePath } from "next/cache";
import pool from "./db";
import { redirect } from "next/navigation";

export async function updateProduct(formData) {
    const proNum = formData.get("proNum");
    const proName = formData.get("proName");
    const price = formData.get("price");
    const proCode = formData.get("proCode");

    try{
        await pool.query(
            "UPDATE PRODUCT SET NAME=?, PRICE=?, PRO_CODE=? WHERE PRO_NUM=?  "
            ,[proName, price, proCode, proNum]
        );

        revalidatePath("/Admin/ProductMgr");        //캐시새로고침 없으면 f5눌러야 갱신됨
    }
    catch(error){
        console.error("수정 오류:", error);
        return { message: "데이터베이스 수정 실패" };
    }

    redirect("/Admin/ProductMgr");
    
}

export async function insertProduct(formData) {
    const proName = formData.get("proName");
    const price = parseInt(formData.get("price"));
    const proCode = formData.get("proCode");

    
    try{
        await pool.query(
            "INSERT INTO PRODUCT(NAME, PRICE, PRO_CODE) VALUES (?, ?, ?);"
            ,[proName, price, proCode]
        );

        revalidatePath("/Admin/ProductMgr");        //캐시새로고침 없으면 f5눌러야 갱신됨
    }
    catch(error){
        console.error("수정 오류:", error);
        return { message: "데이터베이스 수정 실패" };
    }

    redirect("/Admin/ProductMgr");
}