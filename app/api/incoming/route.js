import { NextResponse } from "next/server";
import pool from "@/lib/db";

export async function GET(request) {
    const { searchParams } = new URL(request.url);
    const inCode = searchParams.get("inCode");

    let sql = 
        `SELECT I.IN_NUM, I.COUNT, I.IN_DATE, U.NAME, IC.IN_NAME, P.NAME
        FROM INCOMING I JOIN USERS U
        ON I.USER_NUM = U.USER_NUM
        JOIN INCOMING_CODE IC
        ON IC.IN_CODE = I.IN_CODE
        JOIN PRODUCT P
        ON P.PRO_NUM = I.PRO_NUM`
    const params = [];

    if (inCode && inCode !== "all") {
        sql += " WHERE I.IN_CODE = ?";
        params.push(inCode);
    }

    try {
        const [rows] = await pool.query(sql, params);
        return NextResponse.json(rows); 
    } catch (error) {
        return NextResponse.json({ error: "DB 조회 실패" });
    }
}