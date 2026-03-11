import pool from "@/lib/db";
import { insertOut } from "@/lib/Out_action";
import Link from "next/link";

export default async function OutInsertForm() {
    const [rows] = await pool.query("SELECT * FROM OUTCOMING;")
    const [outRows] = await pool.query("SELECT * FROM OUTCOMING_CODE;")
    const [proRows] = await pool.query("SELECT * FROM PRODUCT;")

    return(
        <div className="page-wrapper">
            <form action={insertOut} className="insert-form">
                <h2>출고 등록</h2>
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
                    <select name="outCode">
                        {outRows.map((items) => (
                            <option key={items.OUT_CODE} value={items.OUT_CODE}>
                                {items.OUT_CODE} : {items.OUT_NAME}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="form-btns">
                    <button type="submit">등록하기</button>
                    <Link href="/User/Outcoming" className="cancel-btn">취소</Link>
                </div>
            </form>
        </div>
    )
}