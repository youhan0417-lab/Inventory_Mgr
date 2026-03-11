import pool from "@/lib/db";
import Link from "next/link";
import OutcomingList from "./OutcomingList";

export default async function OutcomingPage() {
    const [rows] = await pool.query(
        `SELECT O.OUT_NUM, O.COUNT, O.OUT_DATE, U.NAME AS USER_NAME, OC.OUT_NAME, P.NAME AS PRO_NAME
         FROM OUTCOMING O JOIN USERS U ON O.USER_NUM = U.USER_NUM
         JOIN OUTCOMING_CODE OC ON OC.OUT_CODE = O.OUT_CODE
         JOIN PRODUCT P ON P.PRO_NUM = O.PRO_NUM;`
        );

    const [codeRows] = await pool.query("SELECT OUT_CODE, OUT_NAME FROM OUTCOMING_CODE;");

    return (
        <div className="page-wrapper">
            <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px"}}>
                <h2>출고 관리</h2>
                <Link href = "/User/Outcoming/OutInsertForm">출고하기</Link>
            </div>
            
            <OutcomingList initialRows={rows} codes={codeRows} />
        </div>
    );
}

