import pool from "@/lib/db";

export default async function SaleList(){
    const [rows] = await pool.query(
        `SELECT S.SALE_NUM, S.TOTAL_PRICE, S.SALE_DATE, U.NAME
        FROM SALE S JOIN USERS U
        ON S.USER_NUM = U.USER_NUM;`
    )

    return(
        <div className="page-wrapper">
            <h2>판매 기록</h2>
            <table className="list-table">
                <thead>
                    <tr>
                        <th>판매번호</th>
                        <th>총금액</th>
                        <th>판매일</th>
                        <th>판매자</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {rows.map((item) => (
                        <tr key={item.SALE_NUM}>
                            <td>{item.SALE_NUM}</td>
                            <td>{item.TOTAL_PRICE?.toLocaleString()}원</td>
                            <td>{item.SALE_DATE?.toLocaleString("ko-KR")}</td>
                            <td>{item.NAME}</td>
                            <td><a href={`/User/SaleList/SaleDetail/${item.SALE_NUM}`} className="detail-btn">상세정보</a></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}