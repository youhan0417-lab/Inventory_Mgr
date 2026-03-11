import pool from "@/lib/db";
import { insertUser } from "@/lib/User_action";
import Link from "next/link";

export default async function UserInsertForm() {
    const [rows] = await pool.query("SELECT * FROM USER_CODE;")

    return(
        <div className="page-wrapper">
            <form action={insertUser} className="insert-form">
                <h2>사용자 등록</h2>
                <div className="form-row">
                    <label>이름</label>
                    <input name="name" />
                </div>
                <div className="form-row">
                    <label>아이디</label>
                    <input name="id" />
                </div>
                <div className="form-row">
                    <label>비밀번호</label>
                    <input name="password" type="password" />
                </div>
                <div className="form-row">
                    <label>사용자 코드</label>
                    <select name="userCode">
                        {rows.map((items) => (
                            <option key={items.USER_CODE} value={items.USER_CODE}>
                                {items.USER_CODE} : {items.CODE_NAME}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="form-btns">
                    <button type="submit">등록하기</button>
                    <Link href="/Admin/UserMgr" className="cancel-btn">취소</Link>
                </div>
            </form>
        </div>
    )
}