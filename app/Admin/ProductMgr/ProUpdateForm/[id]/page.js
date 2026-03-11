import pool from "@/lib/db";
import { updateProduct } from "@/lib/Pro_action";
import Link from "next/link";

export default async function ProUpdateForm({params}){
    const {id} = await params           
    const [rows] = await pool.query("SELECT * FROM PRODUCT WHERE PRO_NUM = ?",[id])
    const [codeRows] = await pool.query("SELECT * FROM PRO_CODE;")
    const item = rows[0];

    return( 
        <div className="page-wrapper">
            <form action={updateProduct} className="insert-form">
                <h2>제품 수정</h2>
                <div className="form-row">
                    <label>제품번호</label>
                    <input type="text" name="proNum" value={item.PRO_NUM} readOnly style={{background:"#f0f0f0", color:"#888"}}/>
                </div>
                <div className="form-row">
                    <label>제품 이름</label>
                    <input name="proName" defaultValue={item.NAME}/>
                </div>
                <div className="form-row">
                    <label>가격</label>
                    <input name="price" defaultValue={item.PRICE}/>
                </div>
                <div className="form-row">
                    <label>제품 코드</label>
                    <select name="proCode" defaultValue={item.PRO_CODE}>
                        {codeRows.map((items) => (
                            <option key={items.PRO_CODE} value={items.PRO_CODE}>
                                {items.PRO_CODE} : {items.PRO_NAME}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="form-btns">
                    <button type="submit">수정하기</button>
                    <Link href="/Admin/ProductMgr" className="cancel-btn">취소</Link>
                </div>
            </form>
        </div>
    )
}


//params의 [id]에 담고 주소가  http://localhost:3000/Admin/ProductMgr/ProUpdateForm/[id]]/page.js이런식 그래서 [id] 라는 폴더를 만들고 그안에 page.js 넣는다.