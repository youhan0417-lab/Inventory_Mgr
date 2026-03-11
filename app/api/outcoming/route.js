import { NextResponse } from "next/server";
import pool from "@/lib/db";

export async function GET(request) {
    const { searchParams } = new URL(request.url);
    const outCode = searchParams.get("outCode");

    let sql = 
        `SELECT O.OUT_NUM, O.COUNT, O.OUT_DATE, U.NAME AS USER_NAME, OC.OUT_NAME, P.NAME AS PRO_NAME
         FROM OUTCOMING O JOIN USERS U ON O.USER_NUM = U.USER_NUM
         JOIN OUTCOMING_CODE OC ON OC.OUT_CODE = O.OUT_CODE
         JOIN PRODUCT P ON P.PRO_NUM = O.PRO_NUM`
    const params = [];

    if (outCode && outCode !== "all") {
        sql += " WHERE O.OUT_CODE = ?";
        params.push(outCode);
    }

    try {
        const [rows] = await pool.query(sql, params);
        return NextResponse.json(rows); 
    } catch (error) {
        return NextResponse.json({ error: "DB 조회 실패" });
    }
}