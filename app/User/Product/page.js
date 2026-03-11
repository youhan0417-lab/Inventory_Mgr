import pool from "@/lib/db";

export default async function Product(){
    const [rows] = await pool.query("SELECT * FROM PRODUCT;")

    return(
        <div className="page-wrapper">
            <h2>상품조회</h2>
            <table className="list-table">
                <thead>
                    <tr>
                        <th>상품번호</th>
                        <th>상품명</th>
                        <th>가격</th>
                        <th>등록일</th>
                    </tr>
                </thead>
                <tbody>
                    {rows.map((item) => (
                        <tr key={item.PRO_NUM}>
                            <td>{item.PRO_NUM}</td>
                            <td>{item.NAME}</td>
                            <td>{item.PRICE?.toLocaleString()}원</td>
                            <td>{item.CREATED_AT?.toLocaleString("ko-KR")}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}