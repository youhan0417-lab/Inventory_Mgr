import pool from "@/lib/db";
import { updateUser } from "@/lib/User_action"; 
import Link from "next/link";

export default async function UserUpdateForm({ params }) {
    const {id} = await params;

    const [rows] = await pool.query(
        "SELECT * FROM USERS WHERE USER_NUM = ?", [id]
    );

    const user = rows[0];

    const [codeRows] = await pool.query(
        "SELECT * FROM USER_CODE;"
    );

    return (
        <div>
            <form action={updateUser}>
                사용자 번호:<input type="text" name="userNum" value={user.USER_NUM} readOnly /><br/>
                이름: <input name="userName" defaultValue={user.NAME} /><br/>

                아이디: <input name="userId" defaultValue={user.USER_ID} required /><br/>

                비밀번호: <input name="password" type="password" defaultValue={user.USER_PASSWORD} required /><br/>

                사용자 등급: <select name="userCode" defaultValue={user.USER_CODE}>
                    {codeRows.map((code) => (
                        <option key={code.USER_CODE} value={code.USER_CODE}>
                            {code.USER_CODE} : {code.USER_NAME}
                        </option>
                    ))}
                </select>
                <br />

                <button type="submit">수정 하기</button>
                <Link href="/Admin/UserMgr">
                    <button type="button">취소</button>
                </Link>
            </form>
        </div>
    );
}