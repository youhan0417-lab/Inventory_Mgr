"use server"

import pool from "./db";
import { verifySession } from "./session";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function insertSale(cartItems) {
    const session = await verifySession();
    if (!session) return { error: "로그인이 필요합니다." };

    const userNum = session.userId;
    const totalPrice = cartItems.reduce((sum, item) => sum + (item.PRICE * item.count), 0);

    const connection = await pool.getConnection();  //에러발생시 오토커밋 방지하기위해

    try {
        await connection.beginTransaction();

        // 3. SALE insert
        await connection.query(
            "INSERT INTO SALE (TOTAL_PRICE, USER_NUM) VALUES (?, ?)",
            [totalPrice, userNum]
        );

        // 4. 생성된 SALE_NUM
        const [lastSale] = await connection.query(
            "SELECT SALE_NUM FROM SALE WHERE USER_NUM = ? ORDER BY SALE_DATE DESC LIMIT 1",
            [userNum]
        );
        
        if (!lastSale || lastSale.length === 0) throw new Error("판매 번호를 찾을 수 없습니다.");
        const saleNum = lastSale[0].SALE_NUM;

        // 5. 반복문 처리
        for (const item of cartItems) {
            await connection.query(
                "INSERT INTO SALE_DETAILED (COUNT, SALE_PRICE, SALE_NUM, EVENT_NUM, PRO_NUM) VALUES (?, ?, ?, ?, ?)",
                [item.count, item.PRICE, saleNum, item.EVENT_NUM, item.PRO_NUM]
            );

            await connection.query(
                "INSERT INTO OUTCOMING (COUNT, USER_NUM, PRO_NUM, OUT_CODE) VALUES (?, ?, ?, ?)",
                [item.count, userNum, item.PRO_NUM, 'OC001']
            );
        }

        // 6. 모든 성공 시 커밋
        await connection.commit();
        console.log("결제 완료:", saleNum);

    } catch (error) {
        await connection.rollback();
        console.error("결제 처리 중 오류:", error);
        return { error: "데이터베이스 저장 실패: " + error.message };
    } finally {
        connection.release();
    }

    revalidatePath("/User/Product");
    redirect("/User/SaleList");
}