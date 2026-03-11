import pool from "@/lib/db";
import { insertProduct } from "@/lib/Pro_action";
import Link from "next/link";

export default async function ProInsertForm() {
    const [codeRows] = await pool.query("SELECT * FROM PRO_CODE;")

    return(
        <div className="page-wrapper">
            <form action={insertProduct} className="insert-form">
                <h2>제품 등록</h2>
                <div className="form-row">
                    <label>제품 이름</label>
                    <input name="proName" />
                </div>
                <div className="form-row">
                    <label>가격</label>
                    <input name="price" />
                </div>
                <div className="form-row">
                    <label>제품 코드</label>
                    <select name="proCode">
                        {codeRows.map((items) => (
                            <option key={items.PRO_CODE} value={items.PRO_CODE}>
                                {items.PRO_CODE} : {items.PRO_NAME}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="form-btns">
                    <button type="submit">등록하기</button>
                    <Link href="/Admin/ProductMgr" className="cancel-btn">취소</Link>
                </div>
            </form>
        </div>
    )
}