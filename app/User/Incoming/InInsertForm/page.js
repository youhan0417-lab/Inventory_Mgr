import pool from "@/lib/db";
import { insertIn } from "@/lib/In_action";
import Link from "next/link";

export default async function InInsertForm() {
    const [rows] = await pool.query("SELECT * FROM INCOMING;")
    const [inRows] = await pool.query("SELECT * FROM INCOMING_CODE;")
    const [proRows] = await pool.query("SELECT * FROM PRODUCT;")

    return(
        <div className="page-wrapper">
            <form action={insertIn} className="insert-form">
                <h2>입고 등록</h2>
                <div className="form-row">
                    <label>제품이름</label>
                    <select name="proCode">
                        {proRows.map((items) => (
                            <option key={items.PRO_NUM} value={items.PRO_NUM}>
                                {items.PRO_NUM} : {items.NAME}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="form-row">
                    <label>수량</label>
                    <input name="count" />
                </div>
                <div className="form-row">
                    <label>상품 코드</label>
                    <select name="inCode">
                        {inRows.map((items) => (
                            <option key={items.IN_CODE} value={items.IN_CODE}>
                                {items.IN_CODE} : {items.IN_NAME}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="form-btns">
                    <button type="submit">등록하기</button>
                    <Link href="/User/Incoming" className="cancel-btn">취소</Link>
                </div>
            </form>
        </div>
    )
}