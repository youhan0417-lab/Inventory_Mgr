import pool from "@/lib/db";
import Link from "next/link";

export default async function ProductMgr(){
    const [progressRows] = await pool.query(
        "SELECT * FROM EVENT;"  //테스트용
        //"SELECT * FROM EVENT WHERE END_DATE >= CURRENT_TIMESTAMP();"
    )

    const [completeRows] = await pool.query(
        "SELECT * FROM EVENT WHERE END_DATE < CURRENT_TIMESTAMP();"
    )


    return(
        <div className="page-wrapper">
            <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"20px"}}>
                <h2>이벤트 관리</h2>
                <Link href="/Admin/EventMgr/EventInsertForm" className="page-wrapper-btn">이벤트 등록하기</Link>
            </div>

            <h3 style={{marginBottom:"12px", fontSize:"1rem", color:"#1a3a6b"}}>진행중인 이벤트</h3>
            <table className="list-table" style={{marginBottom:"32px"}}>
                <thead>
                    <tr>
                        <th>이벤트 타입</th>
                        <th>시작일</th>
                        <th>종료일</th>
                        <th>상품번호</th>
                    </tr>
                </thead>
                <tbody>
                    {progressRows.map((item) => (
                        <tr key={item.EVENT_NUM}>
                            <td>{item.EVENT_TYPE}</td>
                            <td>{item.START_DATE?.toLocaleString("ko-KR")}</td>
                            <td>{item.END_DATE?.toLocaleString("ko-KR")}</td>
                            <td>{item.PRO_NUM}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <h3 style={{marginBottom:"12px", fontSize:"1rem", color:"#888"}}>완료된 이벤트</h3>
            <table className="list-table">
                <thead>
                    <tr>
                        <th>이벤트 타입</th>
                        <th>시작일</th>
                        <th>종료일</th>
                        <th>상품번호</th>
                    </tr>
                </thead>
                <tbody>
                    {completeRows.map((item) => (
                        <tr key={item.EVENT_NUM}>
                            <td>{item.EVENT_TYPE}</td>
                            <td>{item.START_DATE?.toLocaleString("ko-KR")}</td>
                            <td>{item.END_DATE?.toLocaleString("ko-KR")}</td>
                            <td>{item.PRO_NUM}</td>
                        </tr>
                    ))}
                </tbody>
            </table>


        </div>

    );
}