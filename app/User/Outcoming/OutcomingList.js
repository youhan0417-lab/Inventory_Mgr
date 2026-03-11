"use client";

import { useState } from "react";

export default function OutcomingList({initialRows, codes}) {
    const [rows, setRows] = useState(initialRows);

    const filterChange = async (e) => {
        const val = e.target.value;
        const res = await fetch(`/api/outcoming?outCode=${val}`);
        const data = await res.json();
        setRows(data);
    };

    return (
        <div>
            <div className="filter-bar">
                필터 선택:
                <select onChange={filterChange}>
                    <option value="all">전체 보기</option>
                    {codes.map((c) => (
                        <option key={c.OUT_CODE} value={c.OUT_CODE}>{c.OUT_NAME}</option>
                    ))}
                </select>
            </div>

            <table className="list-table">
                <thead>
                    <tr>
                        <th>출고번호</th>
                        <th>상품이름</th>
                        <th>수량</th>
                        <th>타입</th>
                        <th>출고자</th>
                        <th>출고일</th>
                    </tr>
                </thead>
                <tbody>
                    {rows.map((item) => (
                        <tr key={item.OUT_NUM}>
                            <td>{item.OUT_NUM}</td>
                            <td>{item.PRO_NAME}</td>
                            <td>{item.COUNT}</td>
                            <td>{item.OUT_NAME}</td>
                            <td>{item.USER_NAME}</td>
                            <td>{new Date(item.OUT_DATE).toLocaleString("ko-KR")}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}