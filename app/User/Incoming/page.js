import pool from "@/lib/db";
import IncomingList from "./IncomingList"; // 클라이언트 컴포넌트
import Link from "next/link";

export default async function IncomingPage() {
    const [rows] = await pool.query(
        `SELECT I.IN_NUM, I.COUNT, I.IN_DATE, U.NAME AS USER_NAME, IC.IN_NAME, P.NAME AS PRO_NAME
         FROM INCOMING I JOIN USERS U ON I.USER_NUM = U.USER_NUM
         JOIN INCOMING_CODE IC ON IC.IN_CODE = I.IN_CODE
         JOIN PRODUCT P ON P.PRO_NUM = I.PRO_NUM;`
        );

    const [codeRows] = await pool.query("SELECT IN_CODE, IN_NAME FROM INCOMING_CODE;");

    return (
        <div className="page-wrapper">
            <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px"}}>
                <h2>입고 관리</h2>
                <Link href="/User/Incoming/InInsertForm">입고하기</Link>
            </div>
            <IncomingList initialRows={rows} codes={codeRows} />
        </div>
    );
}