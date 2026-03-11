import pool from "@/lib/db";

export default async function SaleDetail({ params }) {
    const saleNum = params.id;

    const [rows] = await pool.query(
        `SELECT SD.DETAILED_NUM, P.NAME, SD.COUNT, SD.SALE_PRICE, E.EVENT_TYPE
        FROM SALE_DETAILED SD JOIN SALE S
        ON SD.SALE_NUM = S.SALE_NUM JOIN PRODUCT P
        ON P.PRO_NUM = SD.PRO_NUM JOIN EVENT E
        ON E.EVENT_NUM = SD.EVENT_NUM;`
    );

    return (
        <div className="page-wrapper">
            <h2>판매 상세 내역</h2>
            <table className="list-table">
                <thead>
                    <tr>
                        <th>상세번호</th>
                        <th>상품명</th>
                        <th>수량</th>
                        <th>판매가격</th>
                        <th>이벤트</th>
                    </tr>
                </thead>
                <tbody>
                    {rows.map((item) => (
                        <tr key={item.DETAILED_NUM}>
                            <td>{item.DETAILED_NUM}</td>
                            <td>{item.NAME}</td>
                            <td>{item.COUNT}개</td>
                            <td>{item.SALE_PRICE?.toLocaleString()}원</td>
                            <td>{item.EVENT_TYPE}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}