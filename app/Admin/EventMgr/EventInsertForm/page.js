import pool from "@/lib/db";
import { insertEvent } from "@/lib/Event_action";
import Link from "next/link";

export default async function EventInsertForm() {
    const [rows] = await pool.query("SELECT * FROM PRODUCT;")
    const todate = new Date().toISOString().split("T")[0];

    return(
        <div className="page-wrapper">
            <form action={insertEvent} className="insert-form">
                <h2>이벤트 등록</h2>
                <div className="form-row">
                    <label>이벤트 타입</label>
                    <input name="eventType" placeholder="할인율 입력" />
                </div>
                <div className="form-row">
                    <label>시작일</label>
                    <input type="date" name="start_Date" defaultValue={todate} min={todate} />
                </div>
                <div className="form-row">
                    <label>종료일</label>
                    <input type="date" name="end_Date" defaultValue={todate} min={todate} />
                </div>
                <div className="form-row">
                    <label>상품</label>
                    <select name="proCode">
                        {rows.map((items) => (
                            <option key={items.PRO_NUM} value={items.PRO_NUM}>
                                {items.PRO_NUM} : {items.NAME}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="form-btns">
                    <button type="submit">등록하기</button>
                    <Link href="/Admin/EventMgr" className="cancel-btn">취소</Link>
                </div>
            </form>
        </div>
    )
}