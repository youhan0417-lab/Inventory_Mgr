import pool from "@/lib/db";
import Link from "next/link";

export default async function ProductMgr(){
    const [rows] = await pool.query("SELECT * FROM PRODUCT;")

    return(
        <div className="page-wrapper">
            <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"20px"}}>
                <h2>상품 관리</h2>
                <Link href="/Admin/ProductMgr/ProInsertForm" className="page-wrapper-btn">새 제품 등록</Link>
            </div>
            <table className="list-table">
                <thead>
                    <tr>
                        <th>상품번호</th>
                        <th>상품명</th>
                        <th>가격</th>
                        <th>등록일</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {rows.map((item) => (
                        <tr key={item.PRO_NUM}>
                            <td>{item.PRO_NUM}</td>
                            <td>{item.NAME}</td>
                            <td>{item.PRICE?.toLocaleString()}원</td>
                            <td>{item.CREATED_AT?.toLocaleString("ko-KR")}</td>
                            <td><Link href={`/Admin/ProductMgr/ProUpdateForm/${item.PRO_NUM}`} className="detail-btn">수정</Link></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

