"use client";

import { useState } from "react";

export default function IncomingList({initialRows, codes}) {
    const [rows, setRows] = useState(initialRows);

    const filterChange = async (e) => {
        const val = e.target.value;
        const res = await fetch(`/api/incoming?inCode=${val}`);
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
                        <option key={c.IN_CODE} value={c.IN_CODE}>{c.IN_NAME}</option>
                    ))}
                </select>
            </div>

            <table className="list-table">
                <thead>
                    <tr>
                        <th>입고번호</th>
                        <th>상품이름</th>
                        <th>수량</th>
                        <th>타입</th>
                        <th>입고자</th>
                        <th>입고일</th>
                    </tr>
                </thead>
                <tbody>
                    {rows.map((item) => (
                        <tr key={item.IN_NUM}>
                            <td>{item.IN_NUM}</td>
                            <td>{item.PRO_NAME}</td>
                            <td>{item.COUNT}</td>
                            <td>{item.IN_NAME}</td>
                            <td>{item.USER_NAME}</td>
                            <td>{new Date(item.IN_DATE).toLocaleString("ko-KR")}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}