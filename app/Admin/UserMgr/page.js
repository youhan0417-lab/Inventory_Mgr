import pool from "@/lib/db";
import { deleteUser } from "@/lib/User_action";
import Link from "next/link";

export default async function UserMgr(){
    const [rows] = await pool.query("SELECT * FROM USERS WHERE STATE='working';")

    return(
        <div className="page-wrapper">
            <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"20px"}}>
                <h2>사용자 관리</h2>
                <Link href="/Admin/UserMgr/UserInsertForm" className="page-wrapper-btn">사용자 등록</Link>
            </div>
            <table className="list-table">
                <thead>
                    <tr>
                        <th>이름</th>
                        <th>아이디</th>
                        <th>권한</th>
                        <th>등록일</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {rows.map((item) => (
                        <tr key={item.USER_NUM}>
                            <td>{item.NAME}</td>
                            <td>{item.USER_ID}</td>
                            <td>{item.USER_CODE}</td>
                            <td>{item.CREATED_AT?.toLocaleString("ko-KR")}</td>
                            <td style={{display:"flex", gap:"8px"}}>
                                <Link href={`/Admin/UserMgr/UserUpdateForm/${item.USER_NUM}`} className="detail-btn">수정</Link>
                                <form action={deleteUser} style={{display:"inline"}}>
                                    <input type="hidden" name="userNum" value={item.USER_NUM} />
                                    <button type="submit" className="delete-btn">삭제</button>
                                </form>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}